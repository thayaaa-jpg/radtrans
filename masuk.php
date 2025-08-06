<?php
// Mulai session
session_start();

// Koneksi ke database
$servername = "localhost";
$username = "root";
$password = "admin123";
$dbname = "radtrans";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

$login_error = "";

// Cek apakah form sudah disubmit
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    // Siapkan query untuk mencari email pengguna
    $sql = "SELECT id, nama, password FROM users WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();
    $stmt->bind_result($id, $nama, $hashed_password);

    if ($stmt->num_rows > 0) {
        $stmt->fetch();
        // Verifikasi password
        if (password_verify($password, $hashed_password)) {
            // Password cocok, login berhasil
            // Simpan data user ke dalam session
            $_SESSION['loggedin'] = true;
            $_SESSION['id'] = $id;
            $_SESSION['nama'] = $nama;
            $_SESSION['email'] = $email;

            // Redirect ke halaman dashboard atau halaman lain
            header("Location: index.php");
            exit;
        } else {
            // Password salah
            $login_error = "Email atau password salah.";
        }
    } else {
        // Email tidak ditemukan
        $login_error = "Email atau password salah.";
    }

    $stmt->close();
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Akun - RAD Trans</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Outfit:wght@100;200;300;400;500;600;700;800;900&display=swap">
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #f3f4f6;
        }
        .form-container {
            max-width: 420px;
            margin: 4rem auto;
            padding: 2.5rem;
            background: #ffffff;
            border-radius: 1rem;
            box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        .input-field {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 1px solid #d1d5db;
            border-radius: 0.5rem;
            transition: all 0.2s ease-in-out;
            outline: none;
        }
        .input-field:focus {
            border-color: #1335CD;
            box-shadow: 0 0 0 3px rgba(19, 53, 205, 0.2);
        }
        .btn-primary {
            width: 100%;
            padding: 0.75rem 1rem;
            color: white;
            font-weight: 600;
            background-color: #1335CD;
            border-radius: 0.5rem;
            transition: all 0.2s ease-in-out;
        }
        .btn-primary:hover {
            background-color: #081449;
        }
        .alert-error {
            background-color: #fee2e2;
            color: #991b1b;
            border-radius: 0.5rem;
            padding: 1rem;
            margin-bottom: 1.5rem;
        }
    </style>
</head>
<body class="bg-slate-50 flex items-center justify-center min-h-screen">
    <div class="form-container">
        <div class="text-center mb-8">
            <h2 class="font-outfit text-3xl font-bold text-slate-900">Login ke Akun Anda</h2>
            <p class="text-slate-600 mt-2">Selamat datang kembali di RAD Trans.</p>
        </div>

        <?php if (!empty($login_error)): ?>
            <div class="alert-error text-center">
                <?php echo $login_error; ?>
            </div>
        <?php endif; ?>

        <form action="masuk.php" method="POST" class="space-y-6">
            <div>
                <label for="email" class="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" id="email" name="email" class="input-field" placeholder="Masukkan email Anda" required>
            </div>
            <div>
                <label for="password" class="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" id="password" name="password" class="input-field" placeholder="Masukkan password Anda" required>
            </div>
            <button type="submit" class="btn-primary">
                Login
            </button>
        </form>

        <div class="mt-8 text-center text-sm text-slate-600">
            Belum punya akun? <a href="pendaftaran.php" class="font-semibold text-primary-600 hover:text-primary-700 underline">Daftar sekarang</a>
        </div>
    </div>
</body>
</html>
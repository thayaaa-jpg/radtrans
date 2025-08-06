<?php
// Koneksi ke database
$servername = "localhost";
$username = "root";
$password = "admin123";
$dbname = "radtrans";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Cek apakah form sudah disubmit
$registration_success = false;
$registration_error = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama = isset($_POST['nama']) ? $_POST['nama'] : '';
    $email = isset($_POST['email']) ? $_POST['email'] : '';
    $password = isset($_POST['password']) ? $_POST['password'] : '';

    if (!empty($nama) && !empty($email) && !empty($password)) {
        // Cek apakah email sudah terdaftar
        $check_email_sql = "SELECT id FROM users WHERE email = ?";
        $check_email_stmt = $conn->prepare($check_email_sql);
        $check_email_stmt->bind_param("s", $email);
        $check_email_stmt->execute();
        $check_email_stmt->store_result();

        if ($check_email_stmt->num_rows > 0) {
            $registration_error = "Email sudah terdaftar. Silakan gunakan email lain.";
        } else {
            // Hashing password
            $hashed_password = password_hash($password, PASSWORD_DEFAULT);

            // Siapkan dan jalankan query untuk menyimpan data
            $sql = "INSERT INTO users (nama, email, password) VALUES (?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("sss", $nama, $email, $hashed_password);

            if ($stmt->execute()) {
                $registration_success = true;
            } else {
                $registration_error = "Error: " . $stmt->error;
            }

            $stmt->close();
        }
        $check_email_stmt->close();
    } else {
        $registration_error = "Nama, email, dan password tidak boleh kosong.";
    }
}

$conn->close();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pendaftaran Akun - RAD Trans</title>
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
        .alert-success {
            background-color: #d1fae5;
            color: #065f46;
            border-radius: 0.5rem;
            padding: 1rem;
            margin-bottom: 1.5rem;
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
            <h2 class="font-outfit text-3xl font-bold text-slate-900">Daftar Akun Baru</h2>
            <p class="text-slate-600 mt-2">Bergabunglah dengan RAD Trans untuk pengalaman terbaik.</p>
        </div>

        <?php if ($registration_success): ?>
            <div class="alert-success text-center">
                Pendaftaran berhasil! Silakan <a href="masuk.php" class="font-bold underline text-green-700">Login</a> untuk melanjutkan.
            </div>
        <?php endif; ?>

        <?php if (!empty($registration_error)): ?>
            <div class="alert-error text-center">
                <?php echo $registration_error; ?>
            </div>
        <?php endif; ?>

        <form action="pendaftaran.php" method="POST" class="space-y-6">
            <div>
                <label for="nama" class="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input type="text" id="nama" name="nama" class="input-field" placeholder="Masukkan nama lengkap Anda" required>
            </div>
            <div>
                <label for="email" class="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" id="email" name="email" class="input-field" placeholder="Masukkan email aktif Anda" required>
            </div>
            <div>
                <label for="password" class="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" id="password" name="password" class="input-field" placeholder="Buat password yang kuat" required>
            </div>
            <button type="submit" class="btn-primary">
                Daftar
            </button>
        </form>

        <div class="mt-8 text-center text-sm text-slate-600">
            Sudah punya akun? <a href="masuk.php" class="font-semibold text-primary-600 hover:text-primary-700 underline">Login di sini</a>
        </div>
    </div>
</body>
</html>
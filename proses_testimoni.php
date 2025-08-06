<?php
// Koneksi ke database
$servername = "localhost";
$username = "root";
$password = "admin123";
$dbname = "radtrans";

// Buat koneksi
$conn = new mysqli($servername, $username, $password, $dbname);

// Cek koneksi
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Cek apakah form sudah disubmit
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Ambil data dari form
    $nama = $_POST['name'];
    $email = $_POST['email'];
    $pesan = $_POST['message'];
    $foto_path = null;

    // Validasi input
    if (empty($nama) || empty($email) || empty($pesan)) {
        echo "Nama, email, dan pesan tidak boleh kosong.";
        exit();
    }

    // Direktori untuk menyimpan foto
    $target_dir = "uploads/";

    // Proses upload file foto
    if (isset($_FILES['photo']) && $_FILES['photo']['error'] == 0) {
        $imageFileType = strtolower(pathinfo($_FILES["photo"]["name"], PATHINFO_EXTENSION));

        // Buat nama file unik untuk mencegah timpa file
        $unique_filename = uniqid('testimoni_', true) . '.' . $imageFileType;
        $target_path = $target_dir . $unique_filename;

        // Cek apakah direktori uploads ada, jika tidak, buat
        if (!is_dir($target_dir)) {
            mkdir($target_dir, 0777, true);
        }

        // Pindahkan file yang diupload ke direktori target
        if (move_uploaded_file($_FILES["photo"]["tmp_name"], $target_path)) {
            $foto_path = $target_path;
        } else {
            // Berikan pesan error yang lebih informatif jika upload gagal
            echo "Maaf, terjadi kesalahan saat mengunggah foto.";
            exit();
        }
    }

    // Siapkan query untuk menyimpan data testimoni ke database
    $sql = "INSERT INTO testimoni (nama, email, pesan, foto_path) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ssss", $nama, $email, $pesan, $foto_path);

    if ($stmt->execute()) {
        // Redirect ke halaman index setelah sukses
        header("Location: index.php#testimoni");
        exit();
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
}

$conn->close();
?>
-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 05, 2025 at 09:43 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `radtrans`
--

-- --------------------------------------------------------

--
-- Table structure for table `testimoni`
--

CREATE TABLE `testimoni` (
  `id` int(11) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `pesan` text NOT NULL,
  `foto_path` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimoni`
--

INSERT INTO `testimoni` (`id`, `nama`, `email`, `pesan`, `foto_path`, `created_at`) VALUES
(1, 'thayaaa', 'rasya24dezukra@gmail.com', 'bagusss', 'uploads/testimoni_68918ad39e61a9.36155211.png', '2025-08-05 04:38:43'),
(2, 'saputra', 'saputra@gmail.com', 'keren banget RAD Trans inii', 'uploads/testimoni_689191ab2c9199.27637364.jpg', '2025-08-05 05:07:55'),
(4, 'Rasya Athaya Dezukra', 'rasyathaya@students.amikom.ac.id', 'nnnnnn', 'uploads/testimoni_6891a94f5cdad5.47640373.png', '2025-08-05 06:48:47'),
(5, 'aya nurmaya', 'aya@gmail.com', 'keren battt', 'uploads/testimoni_6891b1ae0a4fa8.69420512.jpg', '2025-08-05 07:24:30');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `password`, `created_at`) VALUES
(1, 'Rasya Athaya Dezukra ', 'rasya24dezukra@gmail.com', '$2y$10$R7HZJEWK.Y66YABYwTa3JOSnzPkY.iP1icO.oY.795yeI60fVHko6', '2025-08-05 02:52:12'),
(3, 'reskal', 'reskal@gmail.com', '$2y$10$iuuBHSVc2KX2ohF0vsLQ6.2DnIKCU/4qFaa29LdUbUWXy0T0/DY4O', '2025-08-05 06:06:21'),
(4, 'Rasya', 'resal@gmail.com', '$2y$10$fJ2ldeUjk6MV0NLrLMSCIOL/2ClDY5mVbSaDbMLEyTdS/IDl9dLEC', '2025-08-05 06:49:17'),
(5, 'aya nurmaya', 'aya@gmail.com', '$2y$10$TeoVKNHIQuqgF1op.rd9Eeg9Vu262uWvvWBRzWHiII7Bj/QfAbokW', '2025-08-05 07:24:58');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `testimoni`
--
ALTER TABLE `testimoni`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `testimoni`
--
ALTER TABLE `testimoni`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

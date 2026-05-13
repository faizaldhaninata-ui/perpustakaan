<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Book;
use App\Models\Borrowing;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // ===== 1. BUAT ADMIN =====
        User::create([
            'name' => 'Admin Pustakawan',
            'email' => 'admin@perpus.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
            'phone' => '08111111111',
            'address' => 'Jl. Perpustakaan No. 1, Jakarta',
            'member_id' => 'ADM001',
        ]);

        // ===== 2. BUAT MEMBERS =====
        $member1 = User::create([
            'name' => 'Ahmad Fauzi',
            'email' => 'ahmad@email.com',
            'password' => bcrypt('password'),
            'role' => 'member',
            'phone' => '08123456789',
            'address' => 'Jl. Merdeka No. 10, Bandung',
            'member_id' => 'MBR001',
        ]);

        $member2 = User::create([
            'name' => 'Siti Nurhaliza',
            'email' => 'siti@email.com',
            'password' => bcrypt('password'),
            'role' => 'member',
            'phone' => '08987654321',
            'address' => 'Jl. Sudirman No. 25, Surabaya',
            'member_id' => 'MBR002',
        ]);

        $member3 = User::create([
            'name' => 'Budi Santoso',
            'email' => 'budi@email.com',
            'password' => bcrypt('password'),
            'role' => 'member',
            'phone' => '08567890123',
            'address' => 'Jl. Diponegoro No. 5, Yogyakarta',
            'member_id' => 'MBR003',
        ]);

        // ===== 3. BUAT KATEGORI =====
        $categoryNames = [
            'Pemrograman', 'Desain Grafis', 'Bisnis & Ekonomi', 
            'Novel & Sastra', 'Sejarah', 'Sains & Teknologi', 
            'Matematika', 'Filsafat', 'Kesehatan', 'Hukum'
        ];

        foreach ($categoryNames as $name) {
            Category::create([
                'name' => $name,
                'slug' => \Illuminate\Support\Str::slug($name)
            ]);
        }

        // ===== 4. BUAT BUKU =====
        $books = [
            [
                'title' => 'Laravel 11 for Beginners',
                'author' => 'John Doe',
                'isbn' => '978-1234567801',
                'stock' => 5,
                'category_id' => 1,
                'description' => 'Buku panduan lengkap belajar Laravel 11 dari dasar hingga mahir.',
                'publish_year' => 2024,
                'publisher' => 'TechPress Indonesia',
            ],
            [
                'title' => 'React.js Mastery',
                'author' => 'Jane Smith',
                'isbn' => '978-1234567802',
                'stock' => 3,
                'category_id' => 1,
                'description' => 'Kuasai React.js dari fundamental hingga advanced concepts.',
                'publish_year' => 2023,
                'publisher' => 'CodeMedia',
            ],
            [
                'title' => 'Design Thinking Handbook',
                'author' => 'Tim Brown',
                'isbn' => '978-1234567803',
                'stock' => 2,
                'category_id' => 2,
                'description' => 'Panduan praktis menerapkan design thinking dalam bisnis.',
                'publish_year' => 2022,
                'publisher' => 'CreativeLab',
            ],
            [
                'title' => 'Business Model Canvas',
                'author' => 'Alexander Osterwalder',
                'isbn' => '978-1234567804',
                'stock' => 4,
                'category_id' => 3,
                'description' => 'Membuat model bisnis yang inovatif dan berkelanjutan.',
                'publish_year' => 2021,
                'publisher' => 'BizBooks',
            ],
            [
                'title' => 'Laskar Pelangi',
                'author' => 'Andrea Hirata',
                'isbn' => '978-1234567805',
                'stock' => 10,
                'category_id' => 4,
                'description' => 'Novel inspiratif tentang perjuangan pendidikan di Belitung.',
                'publish_year' => 2005,
                'publisher' => 'Bentang Pustaka',
            ],
            [
                'title' => 'Sejarah Indonesia Modern',
                'author' => 'M.C. Ricklefs',
                'isbn' => '978-1234567806',
                'stock' => 3,
                'category_id' => 5,
                'description' => 'Sejarah lengkap Indonesia dari tahun 1200 hingga 2008.',
                'publish_year' => 2008,
                'publisher' => 'Serambi',
            ],
            [
                'title' => 'Artificial Intelligence Basics',
                'author' => 'Tom Taulli',
                'isbn' => '978-1234567807',
                'stock' => 4,
                'category_id' => 6,
                'description' => 'Pengenalan dasar kecerdasan buatan untuk pemula.',
                'publish_year' => 2023,
                'publisher' => 'Apress',
            ],
            [
                'title' => 'Calculus Made Easy',
                'author' => 'Silvanus P. Thompson',
                'isbn' => '978-1234567808',
                'stock' => 2,
                'category_id' => 7,
                'description' => 'Belajar kalkulus dengan cara yang mudah dipahami.',
                'publish_year' => 1910,
                'publisher' => 'Macmillan',
            ],
            [
                'title' => 'Filosofi Teras',
                'author' => 'Henry Manampiring',
                'isbn' => '978-1234567809',
                'stock' => 7,
                'category_id' => 8,
                'description' => 'Filsafat Stoicisme untuk kehidupan modern yang lebih tenang.',
                'publish_year' => 2018,
                'publisher' => 'Kompas',
            ],
            [
                'title' => 'Healthy Living Guide',
                'author' => 'Dr. Ryan Harvey',
                'isbn' => '978-1234567810',
                'stock' => 5,
                'category_id' => 9,
                'description' => 'Panduan hidup sehat dengan pola makan dan olahraga yang tepat.',
                'publish_year' => 2022,
                'publisher' => 'HealthPress',
            ],
            [
                'title' => 'Pengantar Ilmu Hukum',
                'author' => 'Prof. Sudikno Mertokusumo',
                'isbn' => '978-1234567811',
                'stock' => 3,
                'category_id' => 10,
                'description' => 'Buku wajib mahasiswa hukum untuk memahami dasar-dasar ilmu hukum.',
                'publish_year' => 2019,
                'publisher' => 'Liberty',
            ],
            [
                'title' => 'Bumi Manusia',
                'author' => 'Pramoedya Ananta Toer',
                'isbn' => '978-1234567812',
                'stock' => 6,
                'category_id' => 4,
                'description' => 'Novel klasik Indonesia tentang perjuangan melawan kolonialisme.',
                'publish_year' => 1980,
                'publisher' => 'Hasta Mitra',
            ],
        ];

        foreach ($books as $book) {
            Book::create($book);
        }

        // ===== 5. BUAT DATA PEMINJAMAN =====
        Borrowing::create([
            'user_id' => $member1->id,
            'book_id' => 1,
            'borrow_date' => now()->subDays(7),
            'due_date' => now()->addDays(7),
            'status' => 'borrowed',
            'fine_amount' => 0,
        ]);

        Borrowing::create([
            'user_id' => $member1->id,
            'book_id' => 3,
            'borrow_date' => now()->subDays(14),
            'due_date' => now()->subDays(7),
            'status' => 'overdue',
            'fine_amount' => 14000,
        ]);

        Borrowing::create([
            'user_id' => $member2->id,
            'book_id' => 2,
            'borrow_date' => now()->subDays(10),
            'due_date' => now()->subDays(3),
            'return_date' => now(),
            'status' => 'returned',
            'fine_amount' => 6000,
        ]);

        Borrowing::create([
            'user_id' => $member2->id,
            'book_id' => 5,
            'borrow_date' => now()->subDays(3),
            'due_date' => now()->addDays(4),
            'status' => 'borrowed',
            'fine_amount' => 0,
        ]);

        Borrowing::create([
            'user_id' => $member3->id,
            'book_id' => 7,
            'borrow_date' => now()->subDays(5),
            'due_date' => now()->addDays(2),
            'status' => 'borrowed',
            'fine_amount' => 0,
        ]);

        Borrowing::create([
            'user_id' => $member3->id,
            'book_id' => 9,
            'borrow_date' => now()->subDays(20),
            'due_date' => now()->subDays(13),
            'return_date' => now()->subDays(5),
            'status' => 'returned',
            'fine_amount' => 26000,
        ]);

        echo "\n✅ Seeder berhasil dijalankan!\n";
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
        echo "👤 Admin: admin@perpus.com | password\n";
        echo "👤 Member 1: ahmad@email.com | password\n";
        echo "👤 Member 2: siti@email.com | password\n";
        echo "👤 Member 3: budi@email.com | password\n";
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
    }
}
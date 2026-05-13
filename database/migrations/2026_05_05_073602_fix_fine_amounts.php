<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up()
    {
        // Ambil setting denda per hari
        $setting = DB::table('settings')->where('key', 'fine_per_day')->first();
        $finePerDay = $setting ? (float) $setting->value : 2000;

        // Ambil semua borrowing yang sudah dikembalikan
        $borrowings = DB::table('borrowings')
            ->whereNotNull('return_date')
            ->get();

        foreach ($borrowings as $b) {
            $dueDate = \Carbon\Carbon::parse($b->due_date);
            $returnDate = \Carbon\Carbon::parse($b->return_date);
            $fineAmount = 0;

            if ($returnDate->gt($dueDate)) {
                $daysLate = $dueDate->diffInDays($returnDate);
                $fineAmount = $daysLate * $finePerDay;
            }

            DB::table('borrowings')
                ->where('id', $b->id)
                ->update([
                    'fine_amount' => $fineAmount,
                    'status' => 'returned'
                ]);

            echo "ID: {$b->id} | Telat: " . ($returnDate->gt($dueDate) ? $dueDate->diffInDays($returnDate) . ' hari' : '0 hari') . " | Denda: Rp " . number_format($fineAmount) . "\n";
        }

        echo "\n✅ Selesai! Semua denda sudah positif.\n";
    }

    public function down()
    {
        // No rollback needed
    }
};
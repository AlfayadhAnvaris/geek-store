<?php

namespace Database\Seeders;

use App\Models\City;
use Illuminate\Database\Seeder;

class CitiesTableSeeder extends Seeder
{
    public function run()
    {
        $cities = [

            // ======================
            // Bali (province_id = 1)
            // ======================
            ['id' => 1, 'province_id' => 1, 'name' => 'Denpasar'],
            ['id' => 2, 'province_id' => 1, 'name' => 'Badung'],
            ['id' => 3, 'province_id' => 1, 'name' => 'Gianyar'],
            ['id' => 4, 'province_id' => 1, 'name' => 'Tabanan'],

            // ======================
            // Bangka Belitung (2)
            // ======================
            ['id' => 5, 'province_id' => 2, 'name' => 'Pangkal Pinang'],
            ['id' => 6, 'province_id' => 2, 'name' => 'Bangka'],
            ['id' => 7, 'province_id' => 2, 'name' => 'Belitung'],

            // ======================
            // Banten (3)
            // ======================
            ['id' => 8, 'province_id' => 3, 'name' => 'Serang'],
            ['id' => 9, 'province_id' => 3, 'name' => 'Cilegon'],
            ['id' => 10, 'province_id' => 3, 'name' => 'Tangerang'],
            ['id' => 11, 'province_id' => 3, 'name' => 'Tangerang Selatan'],

            // ======================
            // DI Yogyakarta (5)
            // ======================
            ['id' => 12, 'province_id' => 5, 'name' => 'Yogyakarta'],
            ['id' => 13, 'province_id' => 5, 'name' => 'Sleman'],
            ['id' => 14, 'province_id' => 5, 'name' => 'Bantul'],
            ['id' => 15, 'province_id' => 5, 'name' => 'Kulon Progo'],

            // ======================
            // DKI Jakarta (6)
            // ======================
            ['id' => 16, 'province_id' => 6, 'name' => 'Jakarta Pusat'],
            ['id' => 17, 'province_id' => 6, 'name' => 'Jakarta Barat'],
            ['id' => 18, 'province_id' => 6, 'name' => 'Jakarta Selatan'],
            ['id' => 19, 'province_id' => 6, 'name' => 'Jakarta Timur'],
            ['id' => 20, 'province_id' => 6, 'name' => 'Jakarta Utara'],

            // ======================
            // Jawa Barat (9)
            // ======================
            ['id' => 21, 'province_id' => 9, 'name' => 'Bandung'],
            ['id' => 22, 'province_id' => 9, 'name' => 'Bekasi'],
            ['id' => 23, 'province_id' => 9, 'name' => 'Bogor'],
            ['id' => 24, 'province_id' => 9, 'name' => 'Depok'],
            ['id' => 25, 'province_id' => 9, 'name' => 'Cimahi'],

            // ======================
            // Jawa Tengah (10)
            // ======================
            ['id' => 26, 'province_id' => 10, 'name' => 'Semarang'],
            ['id' => 27, 'province_id' => 10, 'name' => 'Solo'],
            ['id' => 28, 'province_id' => 10, 'name' => 'Magelang'],
            ['id' => 29, 'province_id' => 10, 'name' => 'Pekalongan'],

            // ======================
            // Jawa Timur (11)
            // ======================
            ['id' => 30, 'province_id' => 11, 'name' => 'Surabaya'],
            ['id' => 31, 'province_id' => 11, 'name' => 'Malang'],
            ['id' => 32, 'province_id' => 11, 'name' => 'Sidoarjo'],
            ['id' => 33, 'province_id' => 11, 'name' => 'Kediri'],
        ];

        foreach ($cities as $city) {
            City::updateOrCreate(
                ['id' => $city['id']],
                [
                    'province_id' => $city['province_id'],
                    'name' => $city['name'],
                ]
            );
        }
    }
}

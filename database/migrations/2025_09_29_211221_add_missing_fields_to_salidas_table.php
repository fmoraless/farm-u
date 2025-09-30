<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('salidas', function (Blueprint $table) {
            if (!Schema::hasColumn('salidas', 'stock_actual')) {
                $table->integer('stock_actual')->nullable()->after('cantidad_salida');
            }
            if (!Schema::hasColumn('salidas', 'observaciones')) {
                $table->text('observaciones')->nullable()->after('numero_dau');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('salidas', function (Blueprint $table) {
            $table->dropColumn(['stock_actual', 'observaciones']);
        });
    }
};

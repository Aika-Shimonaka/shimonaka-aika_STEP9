<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class Step9Controller extends Controller
{
    public function index(Request $request)
    {
        // 1. public/shimonaka-aika_STEP9 フォルダの絶対パスを取得
        $path = public_path('shimonaka-aika_STEP9');
        
        // 2. フォルダが存在する場合のみファイルを取得（無ければ空の配列にする）
        $files = [];
        if (File::exists($path)) {
            $files = File::files($path);
        }

        // 3. ログイン後の画面「dashboard」に安全にデータを渡して表示
        return view('dashboard', compact('files'));
    }
}
<?php
$values = [];
$errors = [];
$success = null;
$error = null;

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $values = [];
    $columns = [
        'name',
        'post',
        'email',
        'category',
    ];

    foreach($columns as $key) {
        $values[$key] = $_POST[$key];
        if (empty($_POST[$key])) {
            $errors[$key] = '必ず設定してください。';
        }

        if ($key == 'post' && !preg_match('/^\d{7}$/', $values[$key])) {
            $errors[$key] = "郵便番号は半角数字7桁で入力してください。";
        }
    }

    if (!count($errors)) {

        // データベース接続情報
        $host = "localhost";   // DBサーバー
        $user = "fing_biz";        // DBユーザー
        $pass = "An3_j2DaL";    // DBパスワード
        $db   = "fing_biz"; // DB名

        // MySQL接続
        $conn = mysqli_connect($host, $user, $pass, $db);

        // 接続チェック
        if (!$conn) {
            die("接続失敗: " . mysqli_connect_error());
        }

        $name     = mysqli_real_escape_string($conn, $values['name']);
        $post     = mysqli_real_escape_string($conn, $values['post']);
        $email    = mysqli_real_escape_string($conn, $values['email']);
        $category = mysqli_real_escape_string($conn, implode("|", $values['category']));

        // 1. メール重複チェック
        $check_sql = "SELECT COUNT(*) AS cnt FROM `members` WHERE email = '$email'";
        $result = mysqli_query($conn, $check_sql);
        $row = mysqli_fetch_assoc($result);

        if ($row['cnt'] > 0) {
            // 既に存在する場合
            $error = "このメールアドレスは既に登録されています。";
        } else {
            // insert
            $sql = "INSERT INTO `members` (name, post, email, category) 
                    VALUES ('$name', '$post', '$email', '$category')";

            // 実行
            if (mysqli_query($conn, $sql)) {
                $success = '登録が完了しました。';

                // 利用者へmail通知
                $to = $email;

                $subject = "[Fing3分マガジン] 配信登録が完了しました";
                $message = "$name 様
このたびはFing 3分マガジンにご登録いただき、ありがとうございます。

毎日3分で学べる内容を、メールでお届けいたします。
今日から、$name の生活や仕事に役立つ情報をお楽しみください。

今後ともよろしくお願いいたします。

――――――――――
1万円ホームページ制作

FingDesign
https://www.fingdesign.com/
";
                $headers = "From: noreply@fingdesign.com\r\nContent-Type: text/plain; charset=UTF-8\r\n";
                mail($to, $subject, $message, $headers);

                // 管理者へmail通知
                $to = 'hayaki.w0325@gmail.com,tsubasa0320ashiwa@gmail.com';

                $subject = "[Fing3分マガジン] 申し込み";
                $message = "以下の申し込みがありました。
name : $name
post : $post
email : $email
category : $category
";
                $headers = "From: noreply@fingdesign.com\r\nContent-Type: text/plain; charset=UTF-8\r\n";
                mail($to, $subject, $message, $headers);

            } else {
                $error = "エラー: " . mysqli_error($conn);
            }


        }

        // 接続を閉じる
        mysqli_close($conn);

    }
}
?>


<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fing3分マガジン - Fing Design</title>
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Font Awesome for Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <!-- Google Fonts for Inter and Japanese fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', 'Noto Sans JP', sans-serif;
            background-color: #f7f7f7;
            color: #333;
        }
        .header-bg {
            backdrop-filter: blur(10px);
            background-color: rgba(255, 255, 255, 0.7);
        }
        .text-gradient-main {
            background-image: linear-gradient(to right, #6EE7B7, #3B82F6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .btn-gradient {
            background-image: linear-gradient(to right, #6EE7B7, #3B82F6);
            transition: transform 0.2s;
        }
        .btn-gradient:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .service-card {
            transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .service-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        }
        /* New styles for animated background */
        .animated-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: linear-gradient(45deg, #e0eafc, #cfdef3, #e0eafc);
            background-size: 400% 400%;
            animation: gradient-animation 15s ease infinite;
            z-index: -2; 
        }
        @keyframes gradient-animation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        /* New styles for mobile menu */
        @media (max-width: 767px) {
            #mobile-menu {
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: white;
                padding: 1rem 0;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                flex-direction: column;
                align-items: center;
            }
            #mobile-menu li {
                padding: 0.5rem 0;
                width: 100%;
                text-align: center;
                margin-left: 0; /* Add this line to remove margin on mobile */
            }
        }
    </style>
</head>
<body class="overflow-x-hidden">

    <!-- Header -->
    <header class="fixed top-0 left-0 w-full z-50 py-4 px-6 md:px-12 header-bg">
        <nav class="container mx-auto flex justify-between items-center">
            <a href="" class="text-2xl font-bold text-gray-800">
                <span class="text-gradient-main">Fing</span> 3分マガジン
            </a>
        </nav>
    </header>

    <!-- 1. ファーストビュー (First View) -->
    <section id="first-view" class="relative pt-16 md:pt-32 text-center overflow-hidden">
        <div class="animated-bg"></div>
        <div class="container mx-auto px-4 py-20 md:py-32 relative z-10">
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
                <span class="text-gradient-main">1日3分で</span>学べる
            </h1>
            <p class="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                個人事業主や中小企業オーナーさん<br>
                忙しくて勉強する時間ないですよね…
            </p>
            <p class="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                もう心配いりません！
            </p>
            <p class="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                集客やマーケティングの勉強はこれで安心。<br>
                1日1通、たった3分で読める参考情報をお届けします。
            </p>
            <a href="#contact" class="mt-10 inline-block px-8 py-4 font-bold text-white rounded-full btn-gradient shadow-lg">
                配信登録する <i class="fa-solid fa-arrow-right ml-2"></i>
            </a>
        </div>
        <!-- Wavy SVG Separator -->
        <div class="absolute bottom-0 left-0 w-full z-10">
            <svg viewBox="0 0 1440 100" class="w-full h-auto text-gray-50 fill-current">
                <path d="M0,32L60,42.7C120,53,240,75,360,74.7C480,75,600,53,720,53.3C840,53,960,75,1080,74.7C1200,75,1320,53,1380,42.7L1440,32L1440,100L1380,100C1320,100,1200,100,1080,100C960,100,840,100,720,100C600,100,480,100,360,100C240,100,120,100,60,100L0,100Z"></path>
            </svg>
        </div>
    </section>

    <!-- 5. お問合せ (Contact) -->
    <section id="contact" class="py-20 bg-white">
        <div class="container mx-auto px-4 max-w-2xl">
            <h2 class="text-center text-3xl md:text-4xl font-bold mb-12 text-gray-800">
                <span class="text-gradient-main">配信登録</span>
            </h2>

            <?php if($success):?>
            <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
                <?php echo htmlspecialchars($success, ENT_QUOTES, 'UTF-8'); ?>
            </div>
            <?php elseif($error):?>
            <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
                <?php echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8'); ?>
            </div>
            <?php else:?>

            <div class="mb-12 p-4 md:p-6 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 rounded">
                <ul class="list-disc list-inside space-y-2">
                    <li>毎日18時頃にメールを送信します。</li>
                    <li>@fingdesign.com からのメールを受信できるよう設定してください。</li>
                    <li>配信を停止する場合は<a href="mailto:fing.design.lab@gmail.com?subject=%E9%85%8D%E4%BF%A1%E5%81%9C%E6%AD%A2%E5%B8%8C%E6%9C%9B&body=このまま送信してください。" class="underline">こちら</a>。</li>
                </ul>
            </div>

            <form action="#contact" method="POST" class="bg-gray-50 p-8 rounded-2xl shadow-lg">
                <div class="mb-4">
                    <label for="name" class="block text-gray-700 font-bold mb-2">お名前</label>
                    <input type="text" id="name" name="name" class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value="<?php echo $values['name'] ?? '';?>" required>
                    <?php if(!empty($errors['name'])):?><p class="text-red-500 text-sm mt-1"><?php echo $errors['name'];?></p><?php endif;?>
                </div>
                <div class="mb-4">
                    <label for="name" class="block text-gray-700 font-bold mb-2">郵便番号</label>
                    <input type="text" id="post" name="post" class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value="<?php echo $values['post'] ?? '';?>" required>
                    <?php if(!empty($errors['post'])):?><p class="text-red-500 text-sm mt-1"><?php echo $errors['post'];?></p><?php endif;?>
                </div>
                <div class="mb-4">
                    <label for="email" class="block text-gray-700 font-bold mb-2">メールアドレス</label>
                    <input type="email" id="email" name="email" class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" value="<?php echo $values['email'] ?? '';?>" required>
                    <?php if(!empty($errors['email'])):?><p class="text-red-500 text-sm mt-1"><?php echo $errors['email'];?></p><?php endif;?>
                </div>
                
                <!-- 配信カテゴリ選択 -->
                <!-- div class="mb-6">
                    <label class="block text-gray-700 font-bold mb-3">配信カテゴリ</label>
                    <div class="space-y-2">
                        <label class="flex items-center">
                            <input type="checkbox" name="category[]" value="1" class="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                            <span class="text-gray-700">マーケティング基礎</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" name="category[]" value="2" class="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                            <span class="text-gray-700">業種別マーケティング事例</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" name="category[]" value="3" class="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                            <span class="text-gray-700">成功事例集</span>
                        </label>
                        <label class="flex items-center">
                            <input type="checkbox" name="category[]" value="4" class="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                            <span class="text-gray-700">AIトレンド＆活用法</span>
                        </label>
                    </div>
                    <?php if(!empty($errors['category'])):?><p class="text-red-500 text-sm mt-1"><?php echo $errors['category'];?></p><?php endif;?>
                </div -->

                <input type="hidden" name="category[]" value="1">
                <button type="submit" class="w-full px-6 py-3 text-white font-bold rounded-full btn-gradient shadow-lg">
                    登録する
                </button>
            </form>
            <?php endif;?>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-center py-6 text-gray-400">
        <div class="container mx-auto px-4">
            <div class="md:flex md:justify-between md:items-center">
                <p>&copy; 2025 Fing Design. All Rights Reserved.</p>
            </div>
        </div>
    </footer>

    <script>
    </script>

</body>
</html>

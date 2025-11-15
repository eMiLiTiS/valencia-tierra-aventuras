<?php
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = strip_tags($_POST["name"]);
    $email = filter_var($_POST["email"], FILTER_VALIDATE_EMAIL);
    $message = strip_tags($_POST["message"]);

    if (!$email) {
        echo json_encode(["success" => false, "error" => "Email inválido"]);
        exit;
    }

    $to = "juancarloscocera76@gmail.com"; 
    $subject = "Nuevo mensaje desde la web";
    $body = "Nombre: $name\nEmail: $email\n\nMensaje:\n$message";

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(["success" => true, "message" => "Mensaje enviado"]);
    } else {
        echo json_encode(["success" => false, "error" => "Error al enviar"]);
    }

} else {
    echo json_encode(["success" => false, "error" => "Método no permitido"]);
}

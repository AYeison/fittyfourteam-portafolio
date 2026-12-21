<?php

if (isset($_POST['submit'])) {

  $name = $_POST['name'];
  $mailFrom = $_POST['email'];
  $phone = $_POST['phone'];
  $message = $_POST['message'];
  $select = $_POST['serviceName'];

  $subject = "Email from alecconstruction.com to ".$select." Information Request From:" .$name;
  $mailTo = "info@alecconstruction.com";
  $headers = "From: ".$mailFrom;
  
  $txt = "You have received an e-mail from ".$name.".\n\n"."Phone Number: ".$phone."\n\n\n\n".$message;

  mail($mailTo, $subject, $txt, $headers);
  header("Location: /?mailsend=success#success");
}

?>

<?php

$nome = $_POST['name'] ;
$nip = $_POST['nip'];
$telefone = $_POST['tel'];
$lugardacons = $_POST['lc'];
$Motivoguia = $_POST['mc'];
$Especialista = $_POST['especialista'];


// Conteúdo do documento
$texto = "Nome: " . $nome . "\n";
$texto .= "nip: " . $nip . "\n";
$texto .= "tel: " . $telefone . "\n";
$texto .= "lugar da consulta: " . $lugardacons . "\n";
$texto .= "motivo da guia: " . $Motivoguia . "\n";
$texto .= "Especialista: " . $Especialista . "\n";



// Nome do arquivo
$arquivo = "$nome.txt";

// Criar arquivo
file_put_contents($arquivo, $texto);

// Mensagem
echo "Documento gerado com sucesso!<br>";
echo "<a href='$nome.txt' download>Baixar documento</a>";

?>
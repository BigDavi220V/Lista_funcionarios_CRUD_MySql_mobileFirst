Create database empresa_db;
use empresa_db;

create table funcionarios (
id int auto_increment primary key,
nome varchar(100),
cargo varchar(100),
salario decimal(10,2)
);

select * from funcionarios;
'use strict';

const mysql = require('mysql');
class DAO {
  constructor() {
  

  };

  initiate() {

  const connection = mysql.createConnection({host: 'localhost', user: 'root',password : 'master1307', database: 'xbus'});

  connection.query('CREATE TABLE IF not EXISTS xuser (       \
           name VARCHAR(20) primary key,                     \
           passw VARCHAR(20),                                \
           fname VARCHAR(60),                                \
           mname VARCHAR(60),                                \
           lname VARCHAR(60),                                \
           email VARCHAR(60),                                \
           customer VARCHAR(120),                            \
           gpsid VARCHAR(10),                                \
           Salutation VARCHAR(20),                           \
           ADDRESS VARCHAR(50),                              \
           cell VARCHAR(20),                                 \
           SMS VARCHAR(20),                                  \
           Phone VARCHAR(20),                                \
           Relationship VARCHAR(40),                         \
           Industry VARCHAR(40),                             \
           Street VARCHAR(40),                               \
           City VARCHAR(20),                                 \
           State VARCHAR(20),                                \
           PostalCode VARCHAR(20),                           \
           Country VARCHAR(20),                              \
           status int,                                       \
           sipid VARCHAR(20)                                 \
           ) ');

  connection.query("CREATE TABLE IF not EXISTS xsubscription (name VARCHAR(20) primary key, stime datetime not null default now(), applist VARCHAR(240))");
  connection.query("CREATE TABLE IF not EXISTS xproductown (rid int primary key auto_increment, stime datetime not null default now(), productid VARCHAR(60), appkey VARCHAR(60), customer VARCHAR(120), username VARCHAR(120), status int)");
  connection.query("CREATE TABLE IF not EXISTS xgps (id_track int primary key auto_increment, stime datetime not null default now(), status int, GPSID VARCHAR(20), TRACK text, MODEL text)");
  connection.query("CREATE TABLE IF not EXISTS xroutes (id_route int primary key auto_increment,  rname VARCHAR(20), user VARCHAR(20), stime datetime, memo text, ROUTE text)");
  connection.query("CREATE TABLE IF not EXISTS xchessnet (id_game int primary key auto_increment, wgname VARCHAR(20), bgname VARCHAR(20), stime datetime not null default now(), ftime datetime, status int, game text, memo text)");

  connection.query("CREATE TABLE IF not EXISTS cpayments (id int primary key auto_increment, stime datetime not null default now(), status int, member VARCHAR(20), memo text, summa double, rid int)");
  connection.query("CREATE TABLE IF not EXISTS ctarifs (id int primary key auto_increment, name text, stime datetime not null default now(), variableof VARCHAR(60), cost double, status int)");
  connection.query("CREATE TABLE IF not EXISTS cmessages (id int primary key auto_increment, root_id int, stime datetime not null default now(), status int, folder VARCHAR(60), summary VARCHAR(240), attachlist VARCHAR(240), content text, author VARCHAR(20), recepient VARCHAR(200), addressbook text, weight int)");
  connection.query("CREATE TABLE IF not EXISTS cbalances (id int primary key auto_increment,  member VARCHAR(20), user VARCHAR(20), stime datetime, memo text, summa double)");
  connection.query("CREATE TABLE IF not EXISTS creceipts (id int primary key auto_increment, member VARCHAR(20), metricValueId int, stime datetime not null default now(), ftime datetime, status int, summa double, memo text)");
  connection.query("CREATE TABLE IF not EXISTS cgroups (wgname VARCHAR(20) primary key, whoarein text, memo text,status int default 0)");
  connection.query("CREATE TABLE IF not EXISTS cmetricvalue (id int primary key auto_increment, counterid VARCHAR(20), variablename VARCHAR(20), stime datetime not null default now(), member VARCHAR(20), value double)");
  connection.query("CREATE TABLE IF not EXISTS cevents (id int primary key auto_increment, nameof VARCHAR(200), authorname VARCHAR(20), stime datetime not null default now(), eventtime datetime, status int, memo text, whoareinvolved text, tstart VARCHAR(20), tfinish VARCHAR(20), rootid int)");
  connection.query("CREATE TABLE IF not EXISTS czones (id int primary key auto_increment, nameof VARCHAR(200), stime datetime not null default now(),model text)");
  connection.query("CREATE TABLE IF not EXISTS cdocuments (id int primary key auto_increment, user VARCHAR(20) , nameof VARCHAR(200), stime datetime not null default now(), authorname VARCHAR(20), reference text,  content text, synopsis text, status int)");
  connection.query("CREATE TABLE IF not EXISTS cuseringroup (userid VARCHAR(20), grpid VARCHAR(20), PRIMARY KEY(userid,grpid))");
  connection.query("CREATE TABLE IF not EXISTS cfiles (id int primary key auto_increment, nameof VARCHAR(200), owner VARCHAR(20), mimetype VARCHAR(40), location VARCHAR(200), stime datetime not null default now())");
  connection.query("CREATE TABLE IF not EXISTS ipcalls (id int primary key auto_increment,  timeof datetime not null default now(), user varchar(50), abonents varchar(200),typeof int,duration int,h323 varchar(100),recreference varchar(200))");

  //connection.query('SELECT * FROM xuser WHERE id = ?', [1], function (error, results, fields) {
  
 // if (error) throw error;
 // console.log(results);
 // });

  connection.end();
};
  
  
};

module.exports = {DAO: DAO};
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('stokdrum.db');

export const initDB = () => {
    console.log("INIT DB...");
    db.transaction(tx => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS barang_masuk (...)`
      );
    });
  };
  

export const insertBarangMasuk = (nama, jumlah, tanggal, keterangan, callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO barang_masuk (nama, jumlah, tanggal, keterangan) VALUES (?, ?, ?, ?);',
      [nama, jumlah, tanggal, keterangan],
      (_, result) => callback(true, result),
      (_, error) => {
        console.log("Insert error: ", error);
        callback(false, error);
        return false;
      }
    );
  });
};

export const getAllBarangMasuk = (callback) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM barang_masuk ORDER BY id DESC;',
      [],
      (_, { rows }) => callback(rows._array),
      (_, error) => {
        console.log("Fetch error: ", error);
        return false;
      }
    );
  });
};

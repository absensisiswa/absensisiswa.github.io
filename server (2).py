from flask import Flask, request, jsonify, send_file
from openpyxl import Workbook, load_workbook
from datetime import datetime
import os, threading, re

app = Flask(__name__)

# --- CONFIG ---
LOCK      = threading.Lock()
BASE_DIR  = os.path.dirname(os.path.abspath(__file__))
XLSX_PATH = os.path.join(BASE_DIR, 'absensi_realtime.xlsx')
BATAS_TERLAMBAT = "07:30"

# --- DATABASE SISWA ---
STUDENTS = {
    "2024001": {"name": "Fauzan Adzima",         "kelas": "XII", "gender": "L"},
    "2024002": {"name": "Muhammad Arfan Alwi",   "kelas": "XII", "gender": "L"},
    "2024003": {"name": "Muhammad Dewa Saputra", "kelas": "XII", "gender": "L"},
    "2024004": {"name": "Imam Akbar Kamsad",     "kelas": "XII", "gender": "L"},
    "2024005": {"name": "Sri Eka Syam",          "kelas": "XII", "gender": "P"},
    "2024006": {"name": "Mira",                  "kelas": "XII", "gender": "P"},
    "2024007": {"name": "Sri Ayu Anna",          "kelas": "XII", "gender": "P"},
    "2024008": {"name": "Syifa Charunnisya",     "kelas": "XII", "gender": "P"},
}

@app.after_request
def add_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS"
    return response

def init_xlsx():
    with LOCK:
        if not os.path.exists(XLSX_PATH):
            wb = Workbook()
            ws = wb.active
            ws.title = "Absensi Hari Ini"
            ws.append(["No", "NIS", "Nama Siswa", "Kelas", "Gender", "Jam Masuk", "Status"])
            wb.save(XLSX_PATH)

@app.route('/absen', methods=['POST'])
def absen():
    data = request.json
    raw_nis = (data.get('nis') or '').strip()
    match = re.search(r'\d+', raw_nis)
    nis = match.group() if match else raw_nis

    if nis not in STUDENTS:
        return jsonify({"ok": False, "msg": f"NIS {nis} tidak ditemukan!"}), 404

    now = datetime.now()
    jam = now.strftime("%H:%M:%S")
    tgl = now.strftime("%Y-%m-%d")
    h, m = map(int, jam.split(':')[:2])
    bh, bm = map(int, BATAS_TERLAMBAT.split(':'))
    status = "Terlambat" if (h > bh or (h == bh and m > bm)) else "Hadir"
    s = STUDENTS[nis]
    
    with LOCK:
        init_xlsx()
        wb = load_workbook(XLSX_PATH)
        ws = wb.active
        for row in ws.iter_rows(min_row=2, values_only=True):
            if str(row[1]) == nis:
                return jsonify({"ok": False, "duplicate": True, "msg": f"{s['name']} sudah absen!"})
        ws.append([ws.max_row, nis, s['name'], s['kelas'], s['gender'], jam, status])
        wb.save(XLSX_PATH)
        
    return jsonify({"ok": True, "name": s['name'], "kelas": s['kelas'], "jam": jam, "status": status})

@app.route('/list')
def get_list():
    rows = []
    if os.path.exists(XLSX_PATH):
        wb = load_workbook(XLSX_PATH, data_only=True)
        ws = wb.active
        for row in ws.iter_rows(min_row=2, values_only=True):
            if row[1]:
                rows.append({"nis":row[1], "name":row[2], "kelas":row[3], "jam":row[5], "status":row[6]})
    return jsonify(rows)

# --- INI RUTE YANG TADI HILANG ---
@app.route('/download')
def download():
    if not os.path.exists(XLSX_PATH):
        init_xlsx()
    return send_file(XLSX_PATH, as_attachment=True, download_name=f"absensi_{datetime.now().strftime('%Y%m%d')}.xlsx")

@app.route('/stats')
def stats():
    return jsonify({"status": "online"})

@app.route('/reset', methods=['POST'])
def reset():
    with LOCK:
        if os.path.exists(XLSX_PATH):
            os.remove(XLSX_PATH)
        init_xlsx()
    return jsonify({"ok": True})

if __name__ == '__main__':
    init_xlsx()
    print("SERVER JALAN DI http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
// Bank soal Quiz Trial — diambil dari rumbasha.vercel.app (118 soal).
// "answer" = indeks opsi benar (kunci asli dari panel admin).
// Notasi: $...$ = rumus; \f{a}{b} = pecahan.

export const QUIZ_BANK = [
  {
    id: 1,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{2}{3} + \\f{2}{4}$ adalah …',
    options: ['$\\f{4}{7}$', '$\\f{1}{3}$', '$\\f{7}{6}$', '$\\f{5}{4}$', '$\\f{14}{13}$'],
    answer: 2
  },
  {
    id: 2,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{6}{8} + \\f{1}{2}$ adalah …',
    options: ['$\\f{7}{10}$', '$\\f{3}{8}$', '$\\f{5}{4}$', '$\\f{11}{8}$', '$\\f{10}{17}$'],
    answer: 2
  },
  {
    id: 3,
    mapel: 'Matematika',
    prompt:
      'Ibu memakai $\\f{4}{9}$ kg tepung untuk kue dan $\\f{1}{2}$ kg untuk roti. Berapa kg tepung yang dipakai seluruhnya?',
    options: ['$\\f{5}{11}$', '$\\f{17}{18}$', '$\\f{2}{9}$', '$1$', '$\\f{17}{19}$'],
    answer: 1
  },
  {
    id: 4,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{4}{5} + \\f{1}{2}$ adalah …',
    options: ['$\\f{5}{7}$', '$\\f{2}{5}$', '$\\f{7}{5}$', '$\\f{13}{10}$', '$\\f{13}{11}$'],
    answer: 3
  },
  {
    id: 5,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{3}{5} + \\f{1}{4}$ adalah …',
    options: ['$\\f{4}{9}$', '$\\f{17}{20}$', '$\\f{3}{20}$', '$\\f{9}{10}$', '$\\f{17}{21}$'],
    answer: 1
  },
  {
    id: 6,
    mapel: 'Matematika',
    prompt:
      'Ibu memakai $\\f{1}{3}$ kg tepung untuk kue dan $\\f{3}{5}$ kg untuk roti. Berapa kg tepung yang dipakai seluruhnya?',
    options: ['$\\f{1}{2}$', '$\\f{1}{5}$', '$1$', '$\\f{14}{15}$', '$\\f{7}{8}$'],
    answer: 3
  },
  {
    id: 7,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{1}{2} + \\f{1}{3}$ adalah …',
    options: ['$\\f{2}{5}$', '$\\f{1}{6}$', '$1$', '$\\f{5}{7}$', '$\\f{5}{6}$'],
    answer: 4
  },
  {
    id: 8,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{4}{8} + \\f{2}{3}$ adalah …',
    options: ['$\\f{6}{11}$', '$\\f{1}{3}$', '$\\f{29}{24}$', '$\\f{28}{25}$', '$\\f{7}{6}$'],
    answer: 4
  },
  {
    id: 9,
    mapel: 'Matematika',
    prompt:
      'Ibu memakai $\\f{1}{8}$ kg tepung untuk kue dan $\\f{2}{3}$ kg untuk roti. Berapa kg tepung yang dipakai seluruhnya?',
    options: ['$\\f{3}{11}$', '$\\f{1}{12}$', '$\\f{5}{6}$', '$\\f{19}{25}$', '$\\f{19}{24}$'],
    answer: 4
  },
  {
    id: 10,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{1}{4} + \\f{2}{3}$ adalah …',
    options: ['$\\f{3}{7}$', '$\\f{11}{12}$', '$\\f{1}{6}$', '$1$', '$\\f{11}{13}$'],
    answer: 1
  },
  {
    id: 11,
    mapel: 'Matematika',
    prompt: 'Hasil dari $\\f{5}{7} + \\f{4}{8}$ adalah …',
    options: ['$\\f{3}{5}$', '$\\f{17}{14}$', '$\\f{5}{14}$', '$\\f{69}{56}$', '$\\f{68}{57}$'],
    answer: 1
  },
  {
    id: 12,
    mapel: 'Matematika',
    prompt:
      'Ibu memakai $\\f{3}{7}$ kg tepung untuk kue dan $\\f{4}{5}$ kg untuk roti. Berapa kg tepung yang dipakai seluruhnya?',
    options: ['$\\f{7}{12}$', '$\\f{12}{35}$', '$\\f{43}{35}$', '$\\f{44}{35}$', '$\\f{43}{36}$'],
    answer: 2
  },
  {
    id: 13,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $3 : 8$. Jika uang Budi Rp120.000, uang Andi adalah …',
    options: ['Rp45.000', 'Rp75.000', 'Rp60.000', 'Rp50.000', 'Rp120.000'],
    answer: 0
  },
  {
    id: 14,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $4 : 6$. Jika uang Budi Rp150.000, uang Andi adalah …',
    options: ['Rp100.000', 'Rp50.000', 'Rp125.000', 'Rp105.000', 'Rp150.000'],
    answer: 0
  },
  {
    id: 15,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $2 : 6$. Jika uang Budi Rp270.000, uang Andi adalah …',
    options: ['Rp180.000', 'Rp135.000', 'Rp95.000', 'Rp90.000', 'Rp270.000'],
    answer: 3
  },
  {
    id: 16,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $4 : 5$. Jika uang Budi Rp50.000, uang Andi adalah …',
    options: ['Rp10.000', 'Rp50.000', 'Rp45.000', "Rp40.000 '", 'Rp40.000'],
    answer: 4
  },
  {
    id: 17,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $4 : 8$. Jika uang Budi Rp200.000, uang Andi adalah …',
    options: ['Rp125.000', 'Rp105.000', 'Rp200.000', 'Rp100.000', "Rp100.000 '"],
    answer: 3
  },
  {
    id: 18,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $4 : 5$. Jika uang Budi Rp150.000, uang Andi adalah …',
    options: ['Rp120.000', 'Rp30.000', 'Rp150.000', 'Rp125.000', "Rp120.000 '"],
    answer: 0
  },
  {
    id: 19,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $4 : 7$. Jika uang Budi Rp105.000, uang Andi adalah …',
    options: ['Rp45.000', 'Rp75.000', 'Rp60.000', 'Rp65.000', 'Rp105.000'],
    answer: 2
  },
  {
    id: 20,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $5 : 6$. Jika uang Budi Rp150.000, uang Andi adalah …',
    options: ['Rp125.000', 'Rp25.000', 'Rp150.000', 'Rp130.000', "Rp125.000 '"],
    answer: 0
  },
  {
    id: 21,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $2 : 7$. Jika uang Budi Rp210.000, uang Andi adalah …',
    options: ['Rp150.000', 'Rp90.000', 'Rp65.000', 'Rp60.000', 'Rp210.000'],
    answer: 3
  },
  {
    id: 22,
    mapel: 'Matematika',
    prompt:
      'Perbandingan uang Andi dan Budi adalah $2 : 6$. Jika uang Budi Rp210.000, uang Andi adalah …',
    options: ['Rp70.000', 'Rp140.000', 'Rp105.000', 'Rp75.000', 'Rp210.000'],
    answer: 0
  },
  {
    id: 23,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(4x - 3y) - 4(2x + 3y)$ adalah …',
    options: ['$4x + 21y$', '$4x - 21y$', '$-4x - 21y$', '$20x - 21y$', '$4x + 3y$'],
    answer: 1
  },
  {
    id: 24,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(4x - 1y) - 4(1x + 1y)$ adalah …',
    options: ['$8x + 7y$', '$-8x - 7y$', '$8x - 7y$', '$16x - 7y$', '$8x + y$'],
    answer: 2
  },
  {
    id: 25,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $4(3x - 4y) - 2(2x + 3y)$ adalah …',
    options: ['$8x + 22y$', '$8x - 22y$', '$-8x - 22y$', '$16x - 22y$', '$8x - 10y$'],
    answer: 1
  },
  {
    id: 26,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $2(2x - 4y) - 6(2x + 1y)$ adalah …',
    options: ['$-8x + 14y$', '$8x - 14y$', '$-8x - 14y$', '$16x - 14y$', '$-8x - 2y$'],
    answer: 2
  },
  {
    id: 27,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(4x - 1y) - 4(1x + 2y)$ adalah …',
    options: ['$8x + 11y$', '$8x - 11y$', '$-8x - 11y$', '$16x - 11y$', '$8x + 5y$'],
    answer: 1
  },
  {
    id: 28,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(4x - 1y) - 6(1x + 2y)$ adalah …',
    options: ['$6x + 15y$', '$-6x - 15y$', '$18x - 15y$', '$6x + 9y$', '$6x - 15y$'],
    answer: 4
  },
  {
    id: 29,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $2(6x - 4y) - 2(3x + 1y)$ adalah …',
    options: ['$6x - 10y$', '$6x + 10y$', '$-6x - 10y$', '$18x - 10y$', '$6x - 6y$'],
    answer: 0
  },
  {
    id: 30,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $4(3x - 3y) - 5(1x + 1y)$ adalah …',
    options: ['$7x + 17y$', '$-7x - 17y$', '$17x - 17y$', '$7x - 17y$', '$7x - 7y$'],
    answer: 3
  },
  {
    id: 31,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(6x - 1y) - 3(1x + 1y)$ adalah …',
    options: ['$15x + 6y$', '$-15x - 6y$', '$21x - 6y$', '$15x$', '$15x - 6y$'],
    answer: 4
  },
  {
    id: 32,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $2(3x - 4y) - 6(1x + 1y)$ adalah …',
    options: ['$14y$', '$12x - 14y$', '$-2y$', "$-14y$ '", '$-14y$'],
    answer: 4
  },
  {
    id: 33,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(6x - 2y) - 6(1x + 1y)$ adalah …',
    options: ['$12x - 12y$', '$12x + 12y$', '$-12x - 12y$', '$24x - 12y$', '$12x$'],
    answer: 0
  },
  {
    id: 34,
    mapel: 'Matematika',
    prompt: 'Bentuk sederhana dari $3(2x - 1y) - 3(3x + 3y)$ adalah …',
    options: ['$-3x - 12y$', '$-3x + 12y$', '$3x - 12y$', '$15x - 12y$', '$-3x + 6y$'],
    answer: 0
  },
  {
    id: 35,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $5x + 3 = 33$ adalah …',
    options: ['$x = 7$', '$x = 5$', '$x = 30$', '$x = 6$', '$x = 8$'],
    answer: 3
  },
  {
    id: 36,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $5x + 3 = 43$ adalah …',
    options: ['$x = 9$', '$x = 7$', '$x = 40$', '$x = 8$', '$x = 10$'],
    answer: 3
  },
  {
    id: 37,
    mapel: 'Matematika',
    prompt:
      'Harga 5 buku ditambah ongkos kirim Rp4.000 adalah Rp29.000. Jika harga satu buku $x$ ribu rupiah, nilai $x$ adalah …',
    options: ['$x = 6$', '$x = 4$', '$x = 5$', '$x = 25$', '$x = 7$'],
    answer: 2
  },
  {
    id: 38,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $4x + 1 = 41$ adalah …',
    options: ['$x = 11$', '$x = 9$', '$x = 40$', '$x = 12$', '$x = 10$'],
    answer: 4
  },
  {
    id: 39,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $5x + 8 = 48$ adalah …',
    options: ['$x = 8$', '$x = 9$', '$x = 7$', '$x = 40$', '$x = 10$'],
    answer: 0
  },
  {
    id: 40,
    mapel: 'Matematika',
    prompt:
      'Harga 5 buku ditambah ongkos kirim Rp11.000 adalah Rp51.000. Jika harga satu buku $x$ ribu rupiah, nilai $x$ adalah …',
    options: ['$x = 9$', '$x = 7$', '$x = 8$', '$x = 40$', '$x = 10$'],
    answer: 2
  },
  {
    id: 41,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $4x + 9 = 41$ adalah …',
    options: ['$x = 8$', '$x = 9$', '$x = 7$', '$x = 32$', '$x = 10$'],
    answer: 0
  },
  {
    id: 42,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $5x + 9 = 39$ adalah …',
    options: ['$x = 7$', '$x = 5$', '$x = 6$', '$x = 30$', '$x = 8$'],
    answer: 2
  },
  {
    id: 43,
    mapel: 'Matematika',
    prompt:
      'Harga 3 buku ditambah ongkos kirim Rp2.000 adalah Rp38.000. Jika harga satu buku $x$ ribu rupiah, nilai $x$ adalah …',
    options: ['$x = 13$', '$x = 11$', '$x = 36$', '$x = 12$', '$x = 14$'],
    answer: 3
  },
  {
    id: 44,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $6x + 4 = 28$ adalah …',
    options: ['$x = 5$', '$x = 4$', '$x = 3$', '$x = 24$', '$x = 6$'],
    answer: 1
  },
  {
    id: 45,
    mapel: 'Matematika',
    prompt: 'Nilai $x$ yang memenuhi $5x + 3 = 48$ adalah …',
    options: ['$x = 10$', '$x = 9$', '$x = 8$', '$x = 45$', '$x = 11$'],
    answer: 1
  },
  {
    id: 46,
    mapel: 'Matematika',
    prompt:
      'Harga 2 buku ditambah ongkos kirim Rp13.000 adalah Rp33.000. Jika harga satu buku $x$ ribu rupiah, nilai $x$ adalah …',
    options: ['$x = 10$', '$x = 11$', '$x = 9$', '$x = 20$', '$x = 12$'],
    answer: 0
  },
  {
    id: 47,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 3x + 2 = 0$ adalah …',
    options: [
      '$x = 1$ atau $x = 2$',
      '$x = -1$ atau $x = 2$',
      '$x = 1$ atau $x = -2$',
      '$x = -3$ atau $x = -2$',
      '$x = -1$ atau $x = -2$'
    ],
    answer: 4
  },
  {
    id: 48,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 5x + 6 = 0$ adalah …',
    options: [
      '$x = 2$ atau $x = 3$',
      '$x = -2$ atau $x = 3$',
      '$x = 2$ atau $x = -3$',
      '$x = -5$ atau $x = -6$',
      '$x = -2$ atau $x = -3$'
    ],
    answer: 4
  },
  {
    id: 49,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 5x + 6 = 0$ adalah …',
    options: [
      '$x = 3$ atau $x = 2$',
      '$x = -3$ atau $x = 2$',
      '$x = -3$ atau $x = -2$',
      '$x = 3$ atau $x = -2$',
      '$x = -5$ atau $x = -6$'
    ],
    answer: 2
  },
  {
    id: 50,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 9x + 20 = 0$ adalah …',
    options: [
      '$x = -4$ atau $x = -5$',
      '$x = 4$ atau $x = 5$',
      '$x = -4$ atau $x = 5$',
      '$x = 4$ atau $x = -5$',
      '$x = -9$ atau $x = -20$'
    ],
    answer: 0
  },
  {
    id: 51,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 8x + 12 = 0$ adalah …',
    options: [
      '$x = 6$ atau $x = 2$',
      '$x = -6$ atau $x = 2$',
      '$x = -6$ atau $x = -2$',
      '$x = 6$ atau $x = -2$',
      '$x = -8$ atau $x = -12$'
    ],
    answer: 2
  },
  {
    id: 52,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 6x + 8 = 0$ adalah …',
    options: [
      '$x = 4$ atau $x = 2$',
      '$x = -4$ atau $x = -2$',
      '$x = -4$ atau $x = 2$',
      '$x = 4$ atau $x = -2$',
      '$x = -6$ atau $x = -8$'
    ],
    answer: 1
  },
  {
    id: 53,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 9x + 20 = 0$ adalah …',
    options: [
      '$x = 4$ atau $x = 5$',
      '$x = -4$ atau $x = 5$',
      '$x = 4$ atau $x = -5$',
      '$x = -4$ atau $x = -5$',
      '$x = -9$ atau $x = -20$'
    ],
    answer: 3
  },
  {
    id: 54,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 10x + 24 = 0$ adalah …',
    options: [
      '$x = 4$ atau $x = 6$',
      '$x = -4$ atau $x = -6$',
      '$x = -4$ atau $x = 6$',
      '$x = 4$ atau $x = -6$',
      '$x = -10$ atau $x = -24$'
    ],
    answer: 1
  },
  {
    id: 55,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 7x + 12 = 0$ adalah …',
    options: [
      '$x = 3$ atau $x = 4$',
      '$x = -3$ atau $x = 4$',
      '$x = 3$ atau $x = -4$',
      '$x = -7$ atau $x = -12$',
      '$x = -3$ atau $x = -4$'
    ],
    answer: 4
  },
  {
    id: 56,
    mapel: 'Matematika',
    prompt: 'Akar-akar persamaan $x^2 + 7x + 12 = 0$ adalah …',
    options: [
      '$x = 4$ atau $x = 3$',
      '$x = -4$ atau $x = -3$',
      '$x = -4$ atau $x = 3$',
      '$x = 4$ atau $x = -3$',
      '$x = -7$ atau $x = -12$'
    ],
    answer: 1
  },
  {
    id: 57,
    mapel: 'Matematika',
    prompt: 'Luas lingkaran dengan jari-jari 21 cm adalah … (gunakan $\\pi = \\f{22}{7}$)',
    options: ['132 cm²', '693 cm²', '1.386 cm²', '2.772 cm²', '1.323 cm²'],
    answer: 2
  },
  {
    id: 58,
    mapel: 'Matematika',
    prompt: 'Sebuah persegi panjang berukuran 18 cm × 11 cm. Kelilingnya adalah …',
    options: ['198 cm', '29 cm', '47 cm', '60 cm', '58 cm'],
    answer: 4
  },
  {
    id: 59,
    mapel: 'Matematika',
    prompt: 'Luas lingkaran dengan jari-jari 35 cm adalah … (gunakan $\\pi = \\f{22}{7}$)',
    options: ['220 cm²', '1.925 cm²', '7.700 cm²', '3.675 cm²', '3.850 cm²'],
    answer: 4
  },
  {
    id: 60,
    mapel: 'Matematika',
    prompt: 'Sebuah persegi panjang berukuran 19 cm × 10 cm. Kelilingnya adalah …',
    options: ['190 cm', '29 cm', '48 cm', '60 cm', '58 cm'],
    answer: 4
  },
  {
    id: 61,
    mapel: 'Matematika',
    prompt: 'Luas lingkaran dengan jari-jari 14 cm adalah … (gunakan $\\pi = \\f{22}{7}$)',
    options: ['88 cm²', '308 cm²', '1.232 cm²', '616 cm²', '588 cm²'],
    answer: 3
  },
  {
    id: 62,
    mapel: 'Matematika',
    prompt: 'Sebuah persegi panjang berukuran 19 cm × 10 cm. Kelilingnya adalah …',
    options: ['58 cm', '190 cm', '29 cm', '48 cm', '60 cm'],
    answer: 0
  },
  {
    id: 63,
    mapel: 'Matematika',
    prompt: 'Luas lingkaran dengan jari-jari 28 cm adalah … (gunakan $\\pi = \\f{22}{7}$)',
    options: ['176 cm²', '2.464 cm²', '1.232 cm²', '4.928 cm²', '2.352 cm²'],
    answer: 1
  },
  {
    id: 64,
    mapel: 'Matematika',
    prompt: 'Sebuah persegi panjang berukuran 19 cm × 10 cm. Kelilingnya adalah …',
    options: ['190 cm', '29 cm', '58 cm', '48 cm', '60 cm'],
    answer: 2
  },
  {
    id: 65,
    mapel: 'Matematika',
    prompt: 'Luas lingkaran dengan jari-jari 7 cm adalah … (gunakan $\\pi = \\f{22}{7}$)',
    options: ['44 cm²', '77 cm²', '154 cm²', '308 cm²', '147 cm²'],
    answer: 2
  },
  {
    id: 66,
    mapel: 'Matematika',
    prompt: 'Sebuah persegi panjang berukuran 17 cm × 7 cm. Kelilingnya adalah …',
    options: ['119 cm', '24 cm', '41 cm', '48 cm', '50 cm'],
    answer: 3
  },
  {
    id: 67,
    mapel: 'Matematika',
    prompt: 'Luas lingkaran dengan jari-jari 35 cm adalah … (gunakan $\\pi = \\f{22}{7}$)',
    options: ['220 cm²', '1.925 cm²', '3.850 cm²', '7.700 cm²', '3.675 cm²'],
    answer: 2
  },
  {
    id: 68,
    mapel: 'Matematika',
    prompt: 'Sebuah persegi panjang berukuran 20 cm × 9 cm. Kelilingnya adalah …',
    options: ['180 cm', '29 cm', '58 cm', '49 cm', '60 cm'],
    answer: 2
  },
  {
    id: 69,
    mapel: 'Matematika',
    prompt: 'Segitiga siku-siku memiliki sisi tegak 3 cm dan 4 cm. Panjang sisi miringnya adalah …',
    options: ['7 cm', '6 cm', '4 cm', '5 cm', "5 cm '"],
    answer: 3
  },
  {
    id: 70,
    mapel: 'Matematika',
    prompt: 'Segitiga siku-siku memiliki sisi tegak 6 cm dan 8 cm. Panjang sisi miringnya adalah …',
    options: ['14 cm', '11 cm', '9 cm', "10 cm '", '10 cm'],
    answer: 4
  },
  {
    id: 71,
    mapel: 'Matematika',
    prompt:
      'Segitiga siku-siku memiliki sisi tegak 5 cm dan 12 cm. Panjang sisi miringnya adalah …',
    options: ['17 cm', '14 cm', '12 cm', '13 cm', "13 cm '"],
    answer: 3
  },
  {
    id: 72,
    mapel: 'Matematika',
    prompt:
      'Segitiga siku-siku memiliki sisi tegak 8 cm dan 15 cm. Panjang sisi miringnya adalah …',
    options: ['23 cm', '18 cm', '17 cm', '16 cm', "17 cm '"],
    answer: 2
  },
  {
    id: 73,
    mapel: 'Matematika',
    prompt:
      'Segitiga siku-siku memiliki sisi tegak 9 cm dan 12 cm. Panjang sisi miringnya adalah …',
    options: ['15 cm', '21 cm', '16 cm', '14 cm', '13 cm'],
    answer: 0
  },
  {
    id: 74,
    mapel: 'Matematika',
    prompt:
      'Segitiga siku-siku memiliki sisi tegak 7 cm dan 24 cm. Panjang sisi miringnya adalah …',
    options: ['31 cm', '26 cm', '24 cm', "25 cm '", '25 cm'],
    answer: 4
  },
  {
    id: 75,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 5 siswa: 81, 76, 61, 60, 72. Rata-ratanya adalah …',
    options: ['71', '68', '81', '72', '70'],
    answer: 4
  },
  {
    id: 76,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 6 siswa: 86, 87, 63, 92, 79, 73. Rata-ratanya adalah …',
    options: ['81', '78', '92', '80', '86'],
    answer: 3
  },
  {
    id: 77,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 6 siswa: 81, 86, 87, 71, 80, 87. Rata-ratanya adalah …',
    options: ['82', '83', '80', '87', '86'],
    answer: 0
  },
  {
    id: 78,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 5 siswa: 85, 72, 86, 84, 93. Rata-ratanya adalah …',
    options: ['85', '82', '93', '84', "84 '"],
    answer: 3
  },
  {
    id: 79,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 6 siswa: 95, 66, 71, 64, 92, 68. Rata-ratanya adalah …',
    options: ['77', '74', '76', '95', '71'],
    answer: 2
  },
  {
    id: 80,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 6 siswa: 87, 81, 84, 79, 91, 94. Rata-ratanya adalah …',
    options: ['87', '84', '94', '86', "86 '"],
    answer: 3
  },
  {
    id: 81,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 5 siswa: 83, 61, 92, 74, 60. Rata-ratanya adalah …',
    options: ['74', '75', '72', '92', "74 '"],
    answer: 0
  },
  {
    id: 82,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 6 siswa: 68, 87, 70, 93, 74, 88. Rata-ratanya adalah …',
    options: ['80', '81', '78', '93', '87'],
    answer: 0
  },
  {
    id: 83,
    mapel: 'Matematika',
    prompt: 'Nilai ulangan 6 siswa: 61, 69, 75, 70, 60, 79. Rata-ratanya adalah …',
    options: ['70', '67', '79', '69', "69 '"],
    answer: 3
  },
  {
    id: 84,
    mapel: 'IPA',
    prompt:
      'Benda yang diam akan tetap diam jika resultan gaya padanya nol. Pernyataan ini adalah …',
    options: [
      'Hukum Newton I',
      'Hukum Newton II',
      'Hukum Newton III',
      'Hukum Archimedes',
      'Hukum Pascal'
    ],
    answer: 0
  },
  {
    id: 85,
    mapel: 'IPA',
    prompt: 'Sebuah troli bermassa 4 kg didorong dengan gaya 20 N. Percepatannya adalah …',
    options: ['5 m/s²', '80 m/s²', '16 m/s²', '0,2 m/s²', '24 m/s²'],
    answer: 0
  },
  {
    id: 86,
    mapel: 'IPA',
    prompt: 'Saat kita mendayung, air terdorong ke belakang dan perahu bergerak maju. Ini contoh …',
    options: ['Hukum Newton III', 'Hukum Newton I', 'Hukum Newton II', 'Gaya gesek', 'Gaya pegas'],
    answer: 0
  },
  {
    id: 87,
    mapel: 'IPA',
    prompt:
      'Gaya 30 N bekerja ke kanan dan 12 N ke kiri pada balok 6 kg. Percepatan balok adalah …',
    options: [
      '3 m/s² ke kanan',
      '7 m/s² ke kanan',
      '2 m/s² ke kiri',
      '3 m/s² ke kiri',
      '5 m/s² ke kanan'
    ],
    answer: 0
  },
  {
    id: 88,
    mapel: 'IPA',
    prompt: 'Satuan gaya dalam SI adalah …',
    options: ['newton', 'joule', 'watt', 'pascal', 'kilogram'],
    answer: 0
  },
  {
    id: 89,
    mapel: 'IPA',
    prompt: 'Mobil menempuh 120 km dalam 2 jam dengan kecepatan tetap. Kecepatannya adalah …',
    options: ['60 km/jam', '240 km/jam', '30 km/jam', '120 km/jam', '40 km/jam'],
    answer: 0
  },
  {
    id: 90,
    mapel: 'IPA',
    prompt: 'Gerak benda jatuh bebas termasuk …',
    options: ['GLBB dipercepat', 'GLB', 'GLBB diperlambat', 'gerak melingkar', 'gerak parabola'],
    answer: 0
  },
  {
    id: 91,
    mapel: 'IPA',
    prompt: 'Hambatan 6 Ω dialiri arus 2 A. Tegangannya adalah …',
    options: ['12 V', '3 V', '8 V', '4 V', '0,33 V'],
    answer: 0
  },
  {
    id: 92,
    mapel: 'IPA',
    prompt: 'Perubahan wujud dari padat menjadi gas disebut …',
    options: ['menyublim', 'mencair', 'membeku', 'menguap', 'mengembun'],
    answer: 0
  },
  {
    id: 93,
    mapel: 'IPA',
    prompt: 'Embun di pagi hari terjadi karena peristiwa …',
    options: ['mengembun', 'menguap', 'membeku', 'menyublim', 'mencair'],
    answer: 0
  },
  {
    id: 94,
    mapel: 'IPA',
    prompt: 'Benda bermassa 200 g dengan volume 50 cm³ memiliki massa jenis …',
    options: ['4 g/cm³', '250 g/cm³', '0,25 g/cm³', '150 g/cm³', '10 g/cm³'],
    answer: 0
  },
  {
    id: 95,
    mapel: 'IPA',
    prompt: 'Partikel zat padat memiliki ciri …',
    options: [
      'susunan rapat dan teratur',
      'bergerak sangat bebas',
      'jarak antarpartikel sangat jauh',
      'bentuk mengikuti wadah',
      'mudah dimampatkan'
    ],
    answer: 0
  },
  {
    id: 96,
    mapel: 'IPA',
    prompt: 'Es batu 50 g dibiarkan mencair seluruhnya. Massa air yang terbentuk adalah …',
    options: ['50 g', 'lebih dari 50 g', 'kurang dari 50 g', '0 g', 'tergantung suhu ruang'],
    answer: 0
  },
  {
    id: 97,
    mapel: 'IPA',
    prompt: 'Enzim di mulut yang mengubah amilum menjadi maltosa adalah …',
    options: ['ptialin', 'pepsin', 'renin', 'lipase', 'tripsin'],
    answer: 0
  },
  {
    id: 98,
    mapel: 'IPA',
    prompt: 'Penyerapan sari makanan terutama terjadi di …',
    options: ['usus halus', 'lambung', 'kerongkongan', 'usus besar', 'mulut'],
    answer: 0
  },
  {
    id: 99,
    mapel: 'IPA',
    prompt: 'Bagian sel yang mengatur seluruh kegiatan sel adalah …',
    options: ['inti sel', 'membran sel', 'sitoplasma', 'dinding sel', 'vakuola'],
    answer: 0
  },
  {
    id: 100,
    mapel: 'B. Indonesia',
    prompt: 'Bagian teks narasi yang memperkenalkan tokoh dan latar disebut …',
    options: ['orientasi', 'komplikasi', 'resolusi', 'koda', 'evaluasi'],
    answer: 0
  },
  {
    id: 101,
    mapel: 'B. Indonesia',
    prompt: 'Bagian cerita saat masalah mulai muncul dan memuncak disebut …',
    options: ['komplikasi', 'orientasi', 'resolusi', 'koda', 'abstrak'],
    answer: 0
  },
  {
    id: 102,
    mapel: 'B. Indonesia',
    prompt: 'Kata yang paling banyak dipakai untuk urutan waktu dalam narasi adalah …',
    options: [
      'kemudian, lalu, setelah itu',
      'karena, sebab, akibat',
      'tetapi, namun, sedangkan',
      'jika, apabila, seandainya',
      'dan, serta, juga'
    ],
    answer: 0
  },
  {
    id: 103,
    mapel: 'B. Indonesia',
    prompt: 'Teks eksposisi bertujuan untuk …',
    options: [
      'menjelaskan pendapat disertai fakta',
      'menghibur pembaca',
      'menceritakan pengalaman',
      'melukiskan objek',
      'memberi petunjuk langkah'
    ],
    answer: 0
  },
  {
    id: 104,
    mapel: 'B. Indonesia',
    prompt: 'Kalimat yang efektif adalah …',
    options: [
      'Para siswa mengikuti upacara.',
      'Para siswa-siswa mengikuti upacara.',
      'Para siswa mereka mengikuti upacara.',
      'Siswa-siswa para mengikuti upacara.',
      'Para para siswa mengikuti upacara.'
    ],
    answer: 0
  },
  {
    id: 105,
    mapel: 'B. Indonesia',
    prompt: 'Penulisan kata baku yang benar adalah …',
    options: ['apotek', 'apotik', 'apothek', 'apoteik', 'apotec'],
    answer: 0
  },
  {
    id: 106,
    mapel: 'B. Inggris',
    prompt: 'She ___ to school by bus every day.',
    options: ['goes', 'go', 'going', 'went', 'gone'],
    answer: 0
  },
  {
    id: 107,
    mapel: 'B. Inggris',
    prompt: 'They ___ football on Sundays.',
    options: ['play', 'plays', 'playing', 'played', 'is play'],
    answer: 0
  },
  {
    id: 108,
    mapel: 'B. Inggris',
    prompt: '___ your brother like durian?',
    options: ['Does', 'Do', 'Is', 'Are', 'Did'],
    answer: 0
  },
  {
    id: 109,
    mapel: 'B. Inggris',
    prompt: 'Yesterday I ___ my grandmother.',
    options: ['visited', 'visit', 'visits', 'visiting', 'am visiting'],
    answer: 0
  },
  {
    id: 110,
    mapel: 'B. Inggris',
    prompt: 'The purpose of a descriptive text is to …',
    options: [
      'describe a particular person, place, or thing',
      'tell past events',
      'persuade readers',
      'explain how to make something',
      'report news'
    ],
    answer: 0
  },
  {
    id: 111,
    mapel: 'B. Inggris',
    prompt: '"My cat has soft white fur and blue eyes." This sentence is part of …',
    options: ['description', 'identification', 'orientation', 'resolution', 'conclusion'],
    answer: 0
  },
  {
    id: 112,
    mapel: 'IPS',
    prompt: 'Secara astronomis Indonesia terletak di antara …',
    options: [
      '6° LU – 11° LS dan 95° BT – 141° BT',
      '6° LS – 11° LU dan 95° BB – 141° BB',
      '11° LU – 6° LS dan 141° BT – 95° BB',
      '0° – 11° LS',
      '95° BT – 141° BT saja'
    ],
    answer: 0
  },
  {
    id: 113,
    mapel: 'IPS',
    prompt: 'Akibat letak Indonesia di sekitar garis khatulistiwa adalah …',
    options: [
      'beriklim tropis',
      'memiliki empat musim',
      'bersalju sepanjang tahun',
      'siang dan malam sangat berbeda panjang',
      'tidak ada hujan'
    ],
    answer: 0
  },
  {
    id: 114,
    mapel: 'IPS',
    prompt: 'Komponen peta yang menunjukkan arah adalah …',
    options: ['mata angin', 'legenda', 'skala', 'inset', 'garis astronomis'],
    answer: 0
  },
  {
    id: 115,
    mapel: 'IPS',
    prompt: 'Kerajaan Hindu tertua di Indonesia adalah …',
    options: ['Kutai', 'Majapahit', 'Sriwijaya', 'Mataram Kuno', 'Singasari'],
    answer: 0
  },
  {
    id: 116,
    mapel: 'IPS',
    prompt: 'Kegiatan menyalurkan barang dari produsen ke konsumen disebut …',
    options: ['distribusi', 'produksi', 'konsumsi', 'investasi', 'promosi'],
    answer: 0
  },
  {
    id: 257,
    mapel: 'Matematika',
    prompt: 'Perhatikan gambar segitiga siku-siku di atas. Panjang sisi miring $c$ adalah …',
    options: ['8', '10', '12', '14'],
    answer: 1,
    media: {
      blocks: [
        {
          kind: 'image',
          size: 'sedang',
          caption: 'Gambar 1',
          imageId: 1,
          position: 'atas'
        }
      ]
    }
  },
  {
    id: 258,
    mapel: 'Matematika',
    prompt: 'Rata-rata nilai pada tabel berikut adalah …',
    options: ['75', '78', '80', '82'],
    answer: 2,
    media: {
      blocks: [
        {
          kind: 'table',
          rows: [
            ['Nama', 'Nilai'],
            ['Ani', '70'],
            ['Budi', '80'],
            ['Citra', '90']
          ],
          header: true,
          caption: 'Tabel nilai ulangan',
          position: 'bawah'
        }
      ]
    }
  }
]

export const QUIZ_SUGGESTION = { name: 'Intensif Masuk SMA', price: 750000 }

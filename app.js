const rawAssemblyData = [
  ["2", "Nakur", "02 NAKUR.pdf", "", ""],
  ["3", "Saharanpur Nagar", "03 Saharanpur Nagar.pdf", "", ""],
  ["7", "Gangoh", "07 Gangoh.pdf", "Gangoh (Kairana Loksabha).pdf", "Gangoh Assembly.docx"],
  ["11", "Budhana", "11 Budhana.pdf", "", ""],
  ["21", "Nehtaur (SC)", "21 NEHTAUR SC.pdf", "Nehtaur (SC) (Nagina Loksabha).pdf", ""],
  ["22", "Bijnor", "22 Bijnor.pdf", "Bijnor (Bijnor Loksabha).pdf", ""],
  ["23", "Chandpur", "23 Chandpur.pdf", "Chandpur (Bijnor Loksabha).pdf", ""],
  ["27", "Moradabad Rural", "27 Moradabad Rural.pdf", "Moradabad Rural (Moradabad Loksabha).pdf", ""],
  ["28", "Moradabad Nagar", "28 Moradabad Nagar.pdf", "Moradabad Nagar (Moradabad Loksabha).pdf", ""],
  ["29", "Kundarki", "29 Kundarki.pdf", "Kundarki (Sambhal Loksabha).pdf", ""],
  ["36", "Bilaspur", "36 BILASPUR.pdf", "", ""],
  ["37", "Rampur", "37 RAMPUR.pdf", "", ""],
  ["41", "Amroha", "41 Amroha.pdf", "Amroha (Amroha Loksabha).pdf", ""],
  ["43", "Siwalkhas", "43 Siwalkhas.pdf", "Siwalkhas (Baghpat Loksabha).pdf", ""],
  ["49", "Meerut South", "49 Meerut South.pdf", "", ""],
  ["52", "Bagpat", "52 Bagpat.pdf", "Bagpat (Bagpat Loksabha).pdf", "बागपत विधानसभा .pdf"],
  ["58", "Dholana", "58 Dhaulana.pdf", "", ""],
  ["59", "Hapur", "59 Hapur.pdf", "", ""],
  ["60", "Garhmukteshwar", "60 Garhmukteshwar.pdf", "", ""],
  ["65", "Bulandshahr", "65 Bulandshahr.pdf", "", ""],
  ["75", "Koil", "75 Koil.pdf", "Koil (Aligarh Loksabha).pdf", ""],
  ["76", "Aligarh", "76 ALIGARH.pdf", "Aligarh (Aligarh Loksabha).pdf", ""],
  ["83", "Goverdhan", "83-Goverdhan.pdf", "", ""],
  ["84", "Mathura", "84-Mathura.pdf", "", "Mathura Assembly.docx"],
  ["88", "Agra South", "88 Agra South.pdf", "Agra South (Agra Loksabha).pdf", ""],
  ["92", "Kheragarh", "92 Kheragarh.pdf", "Khairagarh (Fatehpur Sikri Loksabha).pdf", ""],
  ["100", "Kasganj", "100 KASGANJ.pdf", "Kasganj (Etah Loksabha).pdf", ""],
  ["112", "Bisauli (SC)", "112 BISAULI.pdf", "Bisauli (SC) (Badaun Loksabha).pdf", ""],
  ["127", "Pilibhit", "127 Pilibhit.pdf", "Pilibhit (Pilibhit Loksabha).pdf", "पीलीभीत विधानसभा .pdf"],
  ["139", "Gola Gokarnnath", "139 Gola Gokrannath.pdf", "Gola Gokrannath (Kheri Loksabha).pdf", "गोला गोकरननाथ .pdf"],
  ["144", "Mohammadi", "144 Mohammdi.pdf", "Mohammdi (Dhaurahra Loksabha).pdf", ""],
  ["146", "Sitapur", "146-Sitapur.pdf", "Sitapur (Sitapur Loksabha).pdf", ""],
  ["149", "Biswan", "149 Biswan.pdf", "Biswan (Sitapur Loksabha).pdf", ""],
  ["151", "Mahmoodabad", "151-Mahmoodabad.pdf", "Mahmoodabad (Sitapur Loksabha).pdf", ""],
  ["155", "Shahabad", "155 SHAHABAD.pdf", "", ""],
  ["159", "Bilgram-Mallanwan", "159 Bilgram-Mallanwan.pdf", "", ""],
  ["162", "Bangarmau", "162 BANGERMAU.pdf", "Bangarmau (Unnao Loksabha).pdf", ""],
  ["168", "Malihabad (SC)", "168 Maliahabad.pdf", "Malihabad Nagar (Mohanlalganj Loksabha).pdf", ""],
  ["170", "Sarojini Nagar", "170 SarojiniNagar.pdf", "", ""],
  ["173", "Lucknow East", "173 Lucknow East.pdf", "Lucknow East (Lucknow Loksabha).pdf", ""],
  ["175", "Lucknow Cantt", "175 Lucknow Cantonment.pdf", "Lucknow Cantt (Lucknow Loksabha).pdf", ""],
  ["177", "Bachhrawan (SC)", "177 Bachhrawan.pdf", "Bachharawan (Raebareli Loksabha).pdf", ""],
  ["178", "Tiloi", "178 Tiloi.pdf", "Tiloi (Amethi Loksabha).pdf", ""],
  ["179", "Harchandpur", "179 Harchandpur.pdf", "Harchhandpur (Raebareli Loksabha).pdf", ""],
  ["180", "Rae Bareli", "180 Raebareli.pdf", "Raebareli (Raebareli Loksabha).pdf", ""],
  ["181", "Salon (SC)", "181 Salon.pdf", "Salon (Amethi Loksabha).pdf", ""],
  ["182", "Sareni", "182 Sareni.pdf", "Sareni (Raebareli Loksabha).pdf", ""],
  ["183", "Unchahar", "183 Unchahar.pdf", "Uchahar (Raebareli Loksabha).pdf", ""],
  ["184", "Jagdishpur (SC)", "184 Jagdishpur.pdf", "Jagdishpur (Amethi Loksabha).pdf", ""],
  ["185", "Gauriganj", "185 Gauriganj.pdf", "Gauriganj (Amethi Loksabha).pdf", ""],
  ["186", "Amethi", "186 Amethi.pdf", "Amethi (Amethi Loksabha).pdf", ""],
  ["188", "Sultanpur", "188 Sultanpur.pdf", "", ""],
  ["190", "Lambhua", "190 Lambhua.pdf", "", ""],
  ["194", "Farrukhabad", "194 Farrukhabad.pdf", "", ""],
  ["195", "Bhojpur", "195 Bhojpur.pdf", "", ""],
  ["196", "Chhibramau", "196 Chhibramau.pdf", "Chhibramau (Kannauj Loksabha).pdf", ""],
  ["210", "Bithoor", "210 Bithoor.pdf", "Bithoor (Akbarpur Loksabha).pdf", ""],
  ["216", "Kanpur Cantt", "216 Kanpur Cant.pdf", "Kanpur Cantt (Kanpur Loksabha).pdf", ""],
  ["218", "Ghatampur (SC)", "218 Ghatampur.pdf", "Ghatampur (Akbarpur Loksabha).pdf", ""],
  ["220", "Kalpi", "220 Kalpi.pdf", "Kalpi (Jalaun Loksabha).pdf", ""],
  ["221", "Orai (SC)", "221 Orai.pdf", "", ""],
  ["223", "Jhansi Nagar", "223 Jhansi Nagar.pdf", "Jhansi Nagar (Jhansi Loksabha).pdf", ""],
  ["224", "Mauranipur (SC)", "224 Mauranipur.pdf", "Mauranipur (Jhansi Loksabha).pdf", ""],
  ["228", "Hamirpur", "228 Hamirpur Sadar.pdf", "Hamirpur (Hamirpur Loksabha).pdf", ""],
  ["229", "Rath (SC)", "229 Rath.pdf", "Rath (Hamirpur Loksabha).pdf", ""],
  ["237", "Manikpur", "237 Manekpur.pdf", "", ""],
  ["244", "Rampur Khas", "244 Rampur Khas.pdf", "Rampur Khas (Pratapgarh Loksabha).pdf", ""],
  ["248", "Pratapgarh", "248 Pratapgarh.pdf", "Pratapgarh (Pratapgarh Loksabha).pdf", ""],
  ["253", "Chail", "253 Chail.pdf", "Chail (Kaushambi Loksabha).pdf", ""],
  ["256", "Phulpur", "256 Phulpur.pdf", "Phulpur (Phulpur Loksabha).pdf", ""],
  ["260", "Karachhana", "260 Karchhana.pdf", "Karchana (Allahabad Loksabha).pdf", ""],
  ["264", "Bara (SC)", "Form 20 Not Available", "Bara (Allahabad Loksabha).pdf", ""],
  ["265", "Koraon", "Form 20 Not Available", "Koraon (Allahabad Loksabha).pdf", ""],
  ["266", "Kursi", "266 KURSI.pdf", "Kursi (Barabanki Loksabha).pdf", ""],
  ["272", "Haidergarh (SC)", "272 Haidergarh (sc).pdf", "Haidergarh (Barabanki Loksabha).pdf", ""],
  ["274", "Bikapur", "274 Bikapur.pdf", "Bikapur (Faizabad Loksabha).pdf", ""],
  ["277", "Katehari", "277 Katehari.pdf", "Katehari (Ambedkar Nagar Loksabha).pdf", ""],
  ["282", "Balha (SC)", "282 Balha.pdf", "", ""],
  ["283", "Nanpara", "283 Nanpara.pdf", "Nanpara (Bahraich Loksabha).pdf", ""],
  ["290", "Shrawasti", "290 Shravasti.pdf", "Shrawasti (Shravasti Loksabha).pdf", ""],
  ["293", "Utraula", "293 UTRAULA.pdf", "Utraula (Gonda Loksabha).pdf", ""],
  ["301", "Gaura", "301 Gaura.pdf", "Gaura (Gonda Loksabha).pdf", ""],
  ["302", "Shohratgarh", "302 SHOHRATGARH.pdf", "Shohratgarh (Domariyaganj Loksabha).pdf", ""],
  ["307", "Harraiya", "307 Harraiya.pdf", "", ""],
  ["311", "Mahadewa (SC)", "311 Mahadeva.pdf", "", ""],
  ["312", "Menhdawal", "312 Mehndawal.pdf", "Menhdawal (Sant Kabir Nagar Loksabha).pdf", ""],
  ["313", "Khalilabad", "313 Khalilabad.pdf", "", ""],
  ["315", "Pharenda", "315 Pharenda.pdf", "Pharenda (Maharajganj Loksabha).pdf", ""],
  ["318", "Maharajganj (SC)", "318 Maharajganj.pdf", "Maharajganj (Maharajganj Loksabha).pdf", ""],
  ["322", "Gorakhpur Urban", "322 Gorakhpur Urban.pdf", "Gorakhpur Urban (Gorakhpur Loksabha).pdf", ""],
  ["323", "Gorakhpur Rural", "323 Gorakhpur Rural.pdf", "Gorakhpur Rural (Gorakhpur Loksabha).pdf", ""],
  ["327", "Bansgaon (SC)", "327 Bansgaon.pdf", "Bansgaon (Bansgaon Loksabha).pdf", ""],
  ["329", "Khadda", "329 Khadda.pdf", "Khadda (Kushinagar Loksabha).pdf", ""],
  ["331", "Tamkuhi Raj", "331 Tamkuhiraj.pdf", "Tamkuhi Raj (Deoria Loksabha).pdf", ""],
  ["332", "Fazilnagar", "332 fazilnagar.pdf", "Fazilnagar (Deoria Loksabha).pdf", ""],
  ["336", "Rudrapur", "336 Rudrapur.pdf", "Rudrapur (Bansgaon Loksabha).pdf", ""],
  ["340", "Bhatpar Rani", "340 Bhatpar Rani.pdf", "Bhatpar Rani (Salempur Loksabha).pdf", ""],
  ["342", "Barhaj", "342 Barhaj.pdf", "Barhaj (Bansgaon Loksabha).pdf", ""],
  ["353", "Madhuban", "353 Madhuban.pdf", "Madhuban (Ghosi Loksabha).pdf", ""],
  ["357", "Belthara Road (SC)", "357 Belthara Road.pdf", "", ""],
  ["361", "Ballia Nagar", "361 Ballia Nagar.pdf", "", ""],
  ["366", "Jaunpur", "366 Jaunpur.pdf", "Jaunpur (Jaunpur Loksabha).pdf", ""],
  ["373", "Jakhanian (SC)", "373 JAKHANIAN.pdf", "", ""],
  ["377", "Zahoorabad", "377 Zahoorabad.pdf", "", ""],
  ["380", "Mughalsarai", "380 Mughalsarai.pdf", "Mugalsarai (Chandauli Loksabha).pdf", ""],
  ["384", "Pindra", "384 Pindra.pdf", "Pindra (Machhlishahr Loksabha).pdf", ""],
  ["387", "Rohaniya", "387 Rohaniya.pdf", "Rohania (Varanasi Loksabha).pdf", ""],
  ["393", "Gyanpur", "393 GYANPUR.pdf", "Gyanpur (Bhadohi Loksabha).pdf", ""],
  ["394", "Aurai (SC)", "394 AURAI.pdf", "Aurai (Bhadohi Loksabha).pdf", ""],
  ["397", "Majhawan", "397 MAJHAWAN.pdf", "", ""],
  ["399", "Marihan", "399 Marihan.pdf", "", ""],
  ["403", "Duddhi (ST)", "403 Duddhi.pdf", "", ""]
];

const fileUrls = {
  "02 NAKUR.pdf": "https://drive.google.com/file/d/19BNlc5EEKrJsLl0bV93unUaTc4Rz9Qcm/view?usp=drivesdk",
  "03 Saharanpur Nagar.pdf": "https://drive.google.com/file/d/1cWvJxYohWZjrP6v4eSaLA2UAFZjQtslH/view?usp=drivesdk",
  "07 Gangoh.pdf": "https://drive.google.com/file/d/10ll0K3bA3igqeXZi13yPL7ZWkszYBlVJ/view?usp=drivesdk",
  "Gangoh (Kairana Loksabha).pdf": "https://drive.google.com/file/d/1cea_mGSf6aLsx88aL6a-kBTUSNgysi0v/view?usp=drivesdk",
  "Gangoh  (Kairana Loksabha).pdf": "https://drive.google.com/file/d/1cea_mGSf6aLsx88aL6a-kBTUSNgysi0v/view?usp=drivesdk",
  "Gangoh Assembly.docx": "https://docs.google.com/document/d/1cXjRieWO_nvLbr6b0naXBWfbu_01XVqZ/edit?usp=drivesdk&ouid=115036018882036190561&rtpof=true&sd=true",
  "11 Budhana.pdf": "https://drive.google.com/file/d/1H5y-WTk3rYeGJHPBp0L9XgvPhFAQmFfj/view?usp=drivesdk",
  "21 NEHTAUR SC.pdf": "https://drive.google.com/file/d/1mGCBnX9ZJeQK28jMTRf5v5ibafB4C8J7/view?usp=drivesdk",
  "Nehtaur (SC) (Nagina Loksabha).pdf": "https://drive.google.com/file/d/14j9tkEVgucoWfYByVF2_nYdQelGMwOAR/view?usp=drivesdk",
  "Nehtaur (SC) (Nagina  Loksabha).pdf": "https://drive.google.com/file/d/14j9tkEVgucoWfYByVF2_nYdQelGMwOAR/view?usp=drivesdk",
  "22 Bijnor.pdf": "https://drive.google.com/file/d/1XlxNr-0RdudI1q4DF4yZhWOlaN6VJeX-/view?usp=drivesdk",
  "Bijnor (Bijnor Loksabha).pdf": "https://drive.google.com/file/d/1GXgVxkjSCQddB8iYAQC3O1LC46n5xKCX/view?usp=drivesdk",
  "23 Chandpur.pdf": "https://drive.google.com/file/d/1Iy9W0C9XVXE093yw74nmDmRc-YpMB2F0/view?usp=drivesdk",
  "Chandpur (Bijnor Loksabha).pdf": "https://drive.google.com/file/d/1tXnUWC74MQdqNzwayKao7po0uf4gubI9/view?usp=drivesdk",
  "27 Moradabad Rural.pdf": "https://drive.google.com/file/d/1Swqs3kxnY0SN_nLIQumVV5VfyGul4-Cf/view?usp=drivesdk",
  "Moradabad Rural (Moradabad Loksabha).pdf": "https://drive.google.com/file/d/1zKiV_RD1ZePtB4LNGzEhwZ0gYUzpgub5/view?usp=drivesdk",
  "Moradabad Rural (Moradabad  Loksabha).pdf": "https://drive.google.com/file/d/1zKiV_RD1ZePtB4LNGzEhwZ0gYUzpgub5/view?usp=drivesdk",
  "28 Moradabad Nagar.pdf": "https://drive.google.com/file/d/12u_e3thhB67SeAjPbjQrWFVnMY_lr0YY/view?usp=drivesdk",
  "Moradabad Nagar (Moradabad Loksabha).pdf": "https://drive.google.com/file/d/1o6vWDRC1fApCoiGMOzAzllm3ouOnBCu7/view?usp=drivesdk",
  "Moradabad Nagar (Moradabad  Loksabha).pdf": "https://drive.google.com/file/d/1o6vWDRC1fApCoiGMOzAzllm3ouOnBCu7/view?usp=drivesdk",
  "29 Kundarki.pdf": "https://drive.google.com/file/d/1lYSJR6FDNrEP9HeADnRqdG9yvCK3dvts/view?usp=drivesdk",
  "Kundarki (Sambhal Loksabha).pdf": "https://drive.google.com/file/d/1XxAMgqhxIo5AvGdpveDvH0Wd8TUL4Lqi/view?usp=drivesdk",
  "36 BILASPUR.pdf": "https://drive.google.com/file/d/1UAtLdiCdpwhXB_q1udIFh3BZPgKJxPTa/view?usp=drivesdk",
  "37 RAMPUR.pdf": "https://drive.google.com/file/d/1y2rveOxXly0XbXO8Es3Vlc_n80AEWrXH/view?usp=drivesdk",
  "41 Amroha.pdf": "https://drive.google.com/file/d/1LzAyFEWPU6I2cvvg4vwAxnkRBq51-mOl/view?usp=drivesdk",
  "Amroha (Amroha Loksabha).pdf": "https://drive.google.com/file/d/10E5Hms3f-ltpt3kpq7LmcF38c9RM2Uuq/view?usp=drivesdk",
  "43 Siwalkhas.pdf": "https://drive.google.com/file/d/14XxPWkw38H7ygor8ooR6b2TcTvDt8LYF/view?usp=drivesdk",
  "Siwalkhas (Baghpat Loksabha).pdf": "https://drive.google.com/file/d/1uBO_ttZvR5q762DuB-iIjptD2OKJtkkn/view?usp=drivesdk",
  "49 Meerut South.pdf": "https://drive.google.com/file/d/193Lw3OJ7BnWoKhe3IaB1dggrnZstZCXL/view?usp=drivesdk",
  "52 Bagpat.pdf": "https://drive.google.com/file/d/1Pi9kdDFToDjLhUeDSk1hI4SD4yvRvrVJ/view?usp=drivesdk",
  "Bagpat (Bagpat Loksabha).pdf": "https://drive.google.com/file/d/197zqUsERq9RJZ5YeUyv4UHlFVt7tv3-G/view?usp=drivesdk",
  "बागपत विधानसभा .pdf": "https://drive.google.com/file/d/1drqSBNbH9zprKpNX8CyN7USK2Y75wzpt/view?usp=drivesdk",
  "58 Dhaulana.pdf": "https://drive.google.com/file/d/1C_GtmzdU2eq3_L5fXrbZp0zyqTbi5h6l/view?usp=drivesdk",
  "59 Hapur.pdf": "https://drive.google.com/file/d/13BLcytoGCsqYtr_e87-xjBswJGW20rZ0/view?usp=drivesdk",
  "60 Garhmukteshwar.pdf": "https://drive.google.com/file/d/16z2SN4WQZcfp0CEf9oHte7cpAukbu3sX/view?usp=drivesdk",
  "65 Bulandshahr.pdf": "https://drive.google.com/file/d/1vJgeKF72COWZlGygAFdyp_YtSBU45Wd2/view?usp=drivesdk",
  "75 Koil.pdf": "https://drive.google.com/file/d/11I0O2eeS8_RSge6TsrY6ocSnp8Sg9vbo/view?usp=drivesdk",
  "Koil (Aligarh Loksabha).pdf": "https://drive.google.com/file/d/1csTwTb2_QdA3N4R0s2XDYqNrOu1G2Wbw/view?usp=drivesdk",
  "76 ALIGARH.pdf": "https://drive.google.com/file/d/1JVHFUHlRl5ciDp64gw0H0AD2VnGqYZ-a/view?usp=drivesdk",
  "Aligarh (Aligarh Loksabha).pdf": "https://drive.google.com/file/d/1ds3q_Z916mJykJ5o6LtRMyNzgiuoN8XR/view?usp=drivesdk",
  "83-Goverdhan.pdf": "https://drive.google.com/file/d/1Vprs8k-k_sffgQMUItoQH-dSwwAFap40/view?usp=drivesdk",
  "84-Mathura.pdf": "https://drive.google.com/file/d/1bfzwf1h_GlY0mGi8U7pWZPHTymoDHOqo/view?usp=drivesdk",
  "Mathura Assembly.docx": "https://docs.google.com/document/d/1ET14DBh2L_Wa0gfoAfYo5oF4VhKbsek0/edit?usp=drivesdk&ouid=115036018882036190561&rtpof=true&sd=true",
  "88 Agra South.pdf": "https://drive.google.com/file/d/16xIfr0mtWJXzpQ0dPF1qStLk9YA4hec-/view?usp=drivesdk",
  "Agra South (Agra Loksabha).pdf": "https://drive.google.com/file/d/1vOLcoEQcHgQQQ0wgL48P5JArBsS1pGmH/view?usp=drivesdk",
  "92 Kheragarh.pdf": "https://drive.google.com/file/d/1vkF8UHanVf2qJhhpTSLnYwqulT-ZMmwA/view?usp=drivesdk",
  "Khairagarh (Fatehpur Sikri Loksabha).pdf": "https://drive.google.com/file/d/1Td9DBQLRs2d4GtuNKhTOZEDpw3b3MN6T/view?usp=drivesdk",
  "100 KASGANJ.pdf": "https://drive.google.com/file/d/1W4wkLsixVWglZ7pV4OVFFtNKBAS_wT7X/view?usp=drivesdk",
  "Kasganj (Etah Loksabha).pdf": "https://drive.google.com/file/d/1-3pCULxgxEwxo3RXaJXtGbvFS1FC5yn4/view?usp=drivesdk",
  "112 BISAULI.pdf": "https://drive.google.com/file/d/1luFJgZ1sXWHmZgQRFzJCQp_B4Q8RiT6i/view?usp=drivesdk",
  "Bisauli (SC) (Badaun Loksabha).pdf": "https://drive.google.com/file/d/1NbuTWHPW--B2kW9-GMSH2oehMW_8J7Vh/view?usp=drivesdk",
  "Bisauli (SC)  (Badaun Loksabha).pdf": "https://drive.google.com/file/d/1NbuTWHPW--B2kW9-GMSH2oehMW_8J7Vh/view?usp=drivesdk",
  "127 Pilibhit.pdf": "https://drive.google.com/file/d/1bIkolsURE4beVuZn3lY4nWq0mXDijUjp/view?usp=drivesdk",
  "Pilibhit (Pilibhit Loksabha).pdf": "https://drive.google.com/file/d/1Gy6ZLGdCYm52kZq8M5IbnZJC8l2NFRoQ/view?usp=drivesdk",
  "पीलीभीत विधानसभा .pdf": "https://drive.google.com/file/d/1WmP2DakEW--FrA1OqI1zGlqwg3Dok-BL/view?usp=drivesdk",
  "139 Gola Gokrannath.pdf": "https://drive.google.com/file/d/1-BbxR11mOTmF-scS4sMCRcCDsZvWG-RP/view?usp=drivesdk",
  "Gola Gokrannath (Kheri Loksabha).pdf": "https://drive.google.com/file/d/1McAaVl-W2HZRmmja3KAyJxmdw0nD5_B3/view?usp=drivesdk",
  "गोला गोकरननाथ .pdf": "https://drive.google.com/file/d/1vt9ARaiow0suPbTJOIUPSPhXGTZzWmAf/view?usp=drivesdk",
  "144 Mohammdi.pdf": "https://drive.google.com/file/d/1X-KO_OqJmXwldvCJKGfFufVze71Cs1WS/view?usp=drivesdk",
  "Mohammdi (Dhaurahra Loksabha).pdf": "https://drive.google.com/file/d/1zUig2F83gvk3d6EbNhMqljyuPAlVs_UT/view?usp=drivesdk",
  "146-Sitapur.pdf": "https://drive.google.com/file/d/1Hqjv6huqsaLmHfZ8egYRNNmlg6fVMrQ2/view?usp=drivesdk",
  "Sitapur (Sitapur Loksabha).pdf": "https://drive.google.com/file/d/1vySXr4lBWzx13sJp1PBqiYiadaRWbFfi/view?usp=drivesdk",
  "Sitapur  (Sitapur Loksabha).pdf": "https://drive.google.com/file/d/1vySXr4lBWzx13sJp1PBqiYiadaRWbFfi/view?usp=drivesdk",
  "149 Biswan.pdf": "https://drive.google.com/file/d/1xdvafcFxakMSYVKajGP98yApaZK6IQQP/view?usp=drivesdk",
  "Biswan (Sitapur Loksabha).pdf": "https://drive.google.com/file/d/1bL254ArXrKivDJwE8K4iqCx4izw1sTyP/view?usp=drivesdk",
  "Biswan  (Sitapur Loksabha).pdf": "https://drive.google.com/file/d/1bL254ArXrKivDJwE8K4iqCx4izw1sTyP/view?usp=drivesdk",
  "151-Mahmoodabad.pdf": "https://drive.google.com/file/d/1p7CPs1GwsbqYtVho1yIGoR96npYeIlPT/view?usp=drivesdk",
  "Mahmoodabad (Sitapur Loksabha).pdf": "https://drive.google.com/file/d/1fNNeTWJxXOW2bFVXvXHXRIHMzA-QMs89/view?usp=drivesdk",
  "Mahmoodabad  (Sitapur Loksabha).pdf": "https://drive.google.com/file/d/1fNNeTWJxXOW2bFVXvXHXRIHMzA-QMs89/view?usp=drivesdk",
  "155 SHAHABAD.pdf": "https://drive.google.com/file/d/1HVZDu6RMfHlknozEGOCJqhtgKxvw6ZWh/view?usp=drivesdk",
  "159 Bilgram-Mallanwan.pdf": "https://drive.google.com/file/d/1dbt804FvXVGnxsoV2r0Zk08AOY4yKZ5w/view?usp=drivesdk",
  "162 BANGERMAU.pdf": "https://drive.google.com/file/d/1ut0hc6atMArzcM2nCjvbhlS3jBpOmrrP/view?usp=drivesdk",
  "Bangarmau (Unnao Loksabha).pdf": "https://drive.google.com/file/d/1_9fb4sRnI5ahYH5iTfSCq444KpNvBaLu/view?usp=drivesdk",
  "Bangarmau  (Unnao Loksabha).pdf": "https://drive.google.com/file/d/1_9fb4sRnI5ahYH5iTfSCq444KpNvBaLu/view?usp=drivesdk",
  "168 Maliahabad.pdf": "https://drive.google.com/file/d/11okogaTgRldI_lIXLFn1DSC2xsOZfbtO/view?usp=drivesdk",
  "Malihabad Nagar (Mohanlalganj Loksabha).pdf": "https://drive.google.com/file/d/1gBo8lhdYiurfp82CVIJz7EG-br8_Qne0/view?usp=drivesdk",
  "Malihabad Nagar  (Mohanlalganj  Loksabha).pdf": "https://drive.google.com/file/d/1gBo8lhdYiurfp82CVIJz7EG-br8_Qne0/view?usp=drivesdk",
  "170 SarojiniNagar.pdf": "https://drive.google.com/file/d/1LE7DPB-MgAIcnnYCKIQ48o__Uo5IW3Fv/view?usp=drivesdk",
  "173 Lucknow East.pdf": "https://drive.google.com/file/d/11qQAZdyZ92NzMxpzuOp7sbiN9VMN0mB4/view?usp=drivesdk",
  "Lucknow East (Lucknow Loksabha).pdf": "https://drive.google.com/file/d/1OOcK0s9CaYX1dGKtNUSgEuyX_rYoSf1h/view?usp=drivesdk",
  "175 Lucknow Cantonment.pdf": "https://drive.google.com/file/d/1skgC7kJ8nrmgs5GFoJw88R9cK49s6n23/view?usp=drivesdk",
  "Lucknow Cantt (Lucknow Loksabha).pdf": "https://drive.google.com/file/d/10IT6qh7xSOTS_qd7vt2063QsIvO6NZpf/view?usp=drivesdk",
  "Lucknow Cantt  (Lucknow Loksabha).pdf": "https://drive.google.com/file/d/10IT6qh7xSOTS_qd7vt2063QsIvO6NZpf/view?usp=drivesdk",
  "177 Bachhrawan.pdf": "https://drive.google.com/file/d/1RWBIBhwGbxem2WRhto6-yWsuWfa_BsTJ/view?usp=drivesdk",
  "Bachharawan (Raebareli Loksabha).pdf": "https://drive.google.com/file/d/1m1JHOtQSV79q7XaTPMTUpFqUWJbn_iI4/view?usp=drivesdk",
  "178 Tiloi.pdf": "https://drive.google.com/file/d/1DF-IbDwT5N03_9o2EWJo_MOkF5NBNY-b/view?usp=drivesdk",
  "Tiloi (Amethi Loksabha).pdf": "https://drive.google.com/file/d/1prJDEsgCBRcmgGwWQW4oIDeUi4ShNcO2/view?usp=drivesdk",
  "Tiloi  (Amethi Loksabha).pdf": "https://drive.google.com/file/d/1prJDEsgCBRcmgGwWQW4oIDeUi4ShNcO2/view?usp=drivesdk",
  "179 Harchandpur.pdf": "https://drive.google.com/file/d/1KwD4jAoTDysgc4I0A4mTxk5u2GE9DC24/view?usp=drivesdk",
  "Harchhandpur (Raebareli Loksabha).pdf": "https://drive.google.com/file/d/1-OFxwG842nk59T_0YXybDf199hXmkyt4/view?usp=drivesdk",
  "180 Raebareli.pdf": "https://drive.google.com/file/d/1kiFdYRiGZgNKmb0jZrgeefS9s2R7OKVI/view?usp=drivesdk",
  "Raebareli (Raebareli Loksabha).pdf": "https://drive.google.com/file/d/1T7Vgm6km0fPcIZjqA3YjUg2kos_4pz0F/view?usp=drivesdk",
  "181 Salon.pdf": "https://drive.google.com/file/d/13-M6S-lGGIupRTQGiW1tu8SOrYqVcKfR/view?usp=drivesdk",
  "Salon (Amethi Loksabha).pdf": "https://drive.google.com/file/d/1QfdhjCcvTLK9HKU5Vl7F2RyNKAWSfwOw/view?usp=drivesdk",
  "182 Sareni.pdf": "https://drive.google.com/file/d/1CocVjtR8PUfndF0boSHDkngoMngA7xTD/view?usp=drivesdk",
  "Sareni (Raebareli Loksabha).pdf": "https://drive.google.com/file/d/1juvghWVCXXYrBTOMEBdzFqXQRpZuWtLH/view?usp=drivesdk",
  "183 Unchahar.pdf": "https://drive.google.com/file/d/11oymRFBhd9LASrR9dkLapxhGwawooiYp/view?usp=drivesdk",
  "Uchahar (Raebareli Loksabha).pdf": "https://drive.google.com/file/d/1o7fmIWU3kIdSG_77XU8wtnXOZvlGNY_m/view?usp=drivesdk",
  "Uchahar  (Raebareli Loksabha).pdf": "https://drive.google.com/file/d/1o7fmIWU3kIdSG_77XU8wtnXOZvlGNY_m/view?usp=drivesdk",
  "184 Jagdishpur.pdf": "https://drive.google.com/file/d/1TGIm04XqqLV7ohmT-YLkjkzbxRfrffDk/view?usp=drivesdk",
  "Jagdishpur (Amethi Loksabha).pdf": "https://drive.google.com/file/d/171WV0EOcg79wkAbZS0Tle8oues7UFcek/view?usp=drivesdk",
  "185 Gauriganj.pdf": "https://drive.google.com/file/d/17KuFDM1Pb4Mfj7kRo7NfEWevXceXx6je/view?usp=drivesdk",
  "Gauriganj (Amethi Loksabha).pdf": "https://drive.google.com/file/d/15SnoL2fmKYTVy8uOIh5c-DzDLrHolAav/view?usp=drivesdk",
  "186 Amethi.pdf": "https://drive.google.com/file/d/1m8EG0QeocDSCHrfrmzW99_UZOoLzUBMO/view?usp=drivesdk",
  "Amethi (Amethi Loksabha).pdf": "https://drive.google.com/file/d/1gJbrFb_m2SXEsNcdtp1dzBnfx95ODTjE/view?usp=drivesdk",
  "188 Sultanpur.pdf": "https://drive.google.com/file/d/1bGXEeXCNnBoHwN8a_iPoAKEoKlRcq0Uq/view?usp=drivesdk",
  "190 Lambhua.pdf": "https://drive.google.com/file/d/1AG6yrM_cjPyiy8x4qGIdcTFYt_mf0zGc/view?usp=drivesdk",
  "194 Farrukhabad.pdf": "https://drive.google.com/file/d/1L6nbTmCZmdGuRCV8A6szMbuPPyA2-Nti/view?usp=drivesdk",
  "195 Bhojpur.pdf": "https://drive.google.com/file/d/1FoMWT2jpoDcjwSmglq3_DLmXrbJCRj67/view?usp=drivesdk",
  "196 Chhibramau.pdf": "https://drive.google.com/file/d/1rn31o1pUQ6e0rHDkQi0zUmx1yxgMPYtz/view?usp=drivesdk",
  "Chhibramau (Kannauj Loksabha).pdf": "https://drive.google.com/file/d/1fnqMDRQQwp3SztxbFYdhyUHKRTmHmqZ5/view?usp=drivesdk",
  "Chhibramau  (Kannauj Loksabha).pdf": "https://drive.google.com/file/d/1fnqMDRQQwp3SztxbFYdhyUHKRTmHmqZ5/view?usp=drivesdk",
  "210 Bithoor.pdf": "https://drive.google.com/file/d/1FrH0ym1F7p7OnOkkoevZoJAsTrZVku-v/view?usp=drivesdk",
  "Bithoor (Akbarpur Loksabha).pdf": "https://drive.google.com/file/d/1xq_6N5gdpL3MdOHkjJZFyvjIWL39vjD2/view?usp=drivesdk",
  "216 Kanpur Cant.pdf": "https://drive.google.com/file/d/1190mxAfEhPvT6ypV14wX2UHMmL8EUx8U/view?usp=drivesdk",
  "Kanpur Cantt (Kanpur Loksabha).pdf": "https://drive.google.com/file/d/10xgfnczoRjvBS7-z0qm5I3WgCJj3waFm/view?usp=drivesdk",
  "218 Ghatampur.pdf": "https://drive.google.com/file/d/12cp2HxCVYiSvZrG_RIrVar_iV1xTpsPb/view?usp=drivesdk",
  "Ghatampur (Akbarpur Loksabha).pdf": "https://drive.google.com/file/d/1wiOOZsNzBnz7IOl91oh8UN7XybS8QJmi/view?usp=drivesdk",
  "220 Kalpi.pdf": "https://drive.google.com/file/d/1Emi5hZ5S57cR7KFA3I9f7XvuAJnl9ZTB/view?usp=drivesdk",
  "Kalpi (Jalaun Loksabha).pdf": "https://drive.google.com/file/d/1L6ngKdQBTQWae_8h5KK2UIQ6IGs1J6FY/view?usp=drivesdk",
  "221 Orai.pdf": "https://drive.google.com/file/d/1ugek5Hanqw1MAu3XQIh5Z4AR-SmmfskO/view?usp=drivesdk",
  "223 Jhansi Nagar.pdf": "https://drive.google.com/file/d/184Ew9sqqRVEGWvQ_lbt_jsWYkrXGAxk5/view?usp=drivesdk",
  "Jhansi Nagar (Jhansi Loksabha).pdf": "https://drive.google.com/file/d/1Nbud7su8n1jILht3MUWkIJeGnXjxwXv0/view?usp=drivesdk",
  "Jhansi Nagar  (Jhansi Loksabha).pdf": "https://drive.google.com/file/d/1Nbud7su8n1jILht3MUWkIJeGnXjxwXv0/view?usp=drivesdk",
  "224 Mauranipur.pdf": "https://drive.google.com/file/d/1O0VSE1RZDW5g7eI9dLYw5DDLCl6iWdl0/view?usp=drivesdk",
  "Mauranipur (Jhansi Loksabha).pdf": "https://drive.google.com/file/d/1M-KPssfEjq49EYu41GWV6p59CusqMGG0/view?usp=drivesdk",
  "Mauranipur  (Jhansi Loksabha).pdf": "https://drive.google.com/file/d/1M-KPssfEjq49EYu41GWV6p59CusqMGG0/view?usp=drivesdk",
  "228 Hamirpur Sadar.pdf": "https://drive.google.com/file/d/1PYOY2DzXQwMyFeWx2Mvfo8Y9yfuO1ttn/view?usp=drivesdk",
  "Hamirpur (Hamirpur Loksabha).pdf": "https://drive.google.com/file/d/1vqI0Pl8j-Sghc3Ah4hxu0BhX7aoxK05G/view?usp=drivesdk",
  "229 Rath.pdf": "https://drive.google.com/file/d/1LiSb62QgldPUo1CnEC8xCsRiA5HZ3aE5/view?usp=drivesdk",
  "Rath (Hamirpur Loksabha).pdf": "https://drive.google.com/file/d/1iJBAcUbCXHHr1udY1yom5PcUoREVU0SG/view?usp=drivesdk",
  "237 Manekpur.pdf": "https://drive.google.com/file/d/1_mM2i4LsXBv-p6kSV13lMNPO_xc9Debd/view?usp=drivesdk",
  "244 Rampur Khas.pdf": "https://drive.google.com/file/d/1B3Xwh1Wt8pvqIQTaFhjDWhwO5O1cNbdz/view?usp=drivesdk",
  "Rampur Khas (Pratapgarh Loksabha).pdf": "https://drive.google.com/file/d/1RZnHJg1cJ9P-Mi_MZYZQP3ki2oLqazO7/view?usp=drivesdk",
  "248 Pratapgarh.pdf": "https://drive.google.com/file/d/1LU5Y9y6Hs0Uz5g1_GN-s4h6e1UI5rJhW/view?usp=drivesdk",
  "Pratapgarh (Pratapgarh Loksabha).pdf": "https://drive.google.com/file/d/1Af4YfGQcyKpmddWZSy2_wYrFmKNRrB2X/view?usp=drivesdk",
  "253 Chail.pdf": "https://drive.google.com/file/d/1We2mqtUv0xb4co5kEi0aeltpPRH6SzgW/view?usp=drivesdk",
  "Chail (Kaushambi Loksabha).pdf": "https://drive.google.com/file/d/1x4nyO7g_2DeOLdPlxkH5IaREtxFCr5m-/view?usp=drivesdk",
  "256 Phulpur.pdf": "https://drive.google.com/file/d/1HAa-t1W2d1UeHK9TgiFbZ7XKYOBcRmrn/view?usp=drivesdk",
  "Phulpur (Phulpur Loksabha).pdf": "https://drive.google.com/file/d/1c84jePtzCpZZykq7tfQNEVBiVZOq6QqI/view?usp=drivesdk",
  "260 Karchhana.pdf": "https://drive.google.com/file/d/1LPUUrkS44Cf2fbEvMGPv7VbA_1OvM9RM/view?usp=drivesdk",
  "Karchana (Allahabad Loksabha).pdf": "https://drive.google.com/file/d/1i2xl2EBCEI0_8h4bDenEnuCv84u4_tRI/view?usp=drivesdk",
  "Bara (Allahabad Loksabha).pdf": "https://drive.google.com/file/d/1LdYbAFkGo35qef8uuvQzksOp1Mufy0Sb/view?usp=drivesdk",
  "Koraon (Allahabad Loksabha).pdf": "https://drive.google.com/file/d/1q7kZxFcqHUfvBhcWwi1L68O5_XvyTmv3/view?usp=drivesdk",
  "Koraon  (Allahabad Loksabha).pdf": "https://drive.google.com/file/d/1q7kZxFcqHUfvBhcWwi1L68O5_XvyTmv3/view?usp=drivesdk",
  "266 KURSI.pdf": "https://drive.google.com/file/d/1exT8JiB0IGFNS3nY6GdlUeGPL7Y60DcS/view?usp=drivesdk",
  "Kursi (Barabanki Loksabha).pdf": "https://drive.google.com/file/d/1WH2-w4C1tlgoKBAR5mUcnuRXWVZDRGxg/view?usp=drivesdk",
  "272 Haidergarh (sc).pdf": "https://drive.google.com/file/d/1XUMAv-aKdBadYD5hSQI5X-U3OoJLGKfj/view?usp=drivesdk",
  "Haidergarh (Barabanki Loksabha).pdf": "https://drive.google.com/file/d/1B9zPuzwy5BhMOcYyiUQfzhQJB1-BIfSV/view?usp=drivesdk",
  "Haidergarh  (Barabanki  Loksabha).pdf": "https://drive.google.com/file/d/1B9zPuzwy5BhMOcYyiUQfzhQJB1-BIfSV/view?usp=drivesdk",
  "274 Bikapur.pdf": "https://drive.google.com/file/d/1NcaxLWy-ycISwkTPiENlkrTJL2_ba-5a/view?usp=drivesdk",
  "Bikapur (Faizabad Loksabha).pdf": "https://drive.google.com/file/d/1cK6ehmuZ7LLnxFu-DvttdaMLUsRlD4-A/view?usp=drivesdk",
  "Bikapur Assembly.docx": "https://docs.google.com/document/d/12_sRDCCwyLXbe9EaCQSdM2DgFBPNymag/edit?usp=drivesdk&ouid=115036018882036190561&rtpof=true&sd=true",
  "277 Katehari.pdf": "https://drive.google.com/file/d/1WpwYociX9A5gLgfrSSm-w5oGXvsQciff/view?usp=drivesdk",
  "Katehari (Ambedkar Nagar Loksabha).pdf": "https://drive.google.com/file/d/1wDf4tBk81Stq0y5WmYFlVm3zXHlI7yeT/view?usp=drivesdk",
  "282 Balha.pdf": "https://drive.google.com/file/d/1q9ZZBsyw_Zsvy7V6uIFsms6HdWJYpri-/view?usp=drivesdk",
  "283 Nanpara.pdf": "https://drive.google.com/file/d/1ptdEy-090aayHPm_mYclStJEG-NZ5tTo/view?usp=drivesdk",
  "Nanpara (Bahraich Loksabha).pdf": "https://drive.google.com/file/d/1efhZOrCLpGUKKjpveOpnclX0XZly8iLl/view?usp=drivesdk",
  "290 Shravasti.pdf": "https://drive.google.com/file/d/1H78kMd5KTZHrjiPorqKsoWqIRB2N5kIV/view?usp=drivesdk",
  "Shrawasti (Shravasti Loksabha).pdf": "https://drive.google.com/file/d/1GaJl6v3HQW6eYDnwSUlJcvKqcFToCK2L/view?usp=drivesdk",
  "293 UTRAULA.pdf": "https://drive.google.com/file/d/1VMzN5I2ATBSPuh6_Iw8qBuEJNcZUYIwd/view?usp=drivesdk",
  "Utraula (Gonda Loksabha).pdf": "https://drive.google.com/file/d/1lS30iT7dSIytMT0odhroioHrNrAR89ol/view?usp=drivesdk",
  "301 Gaura.pdf": "https://drive.google.com/file/d/1_tz_BrgQtuRxATkp270rEYSTf-Q91MoN/view?usp=drivesdk",
  "Gaura (Gonda Loksabha).pdf": "https://drive.google.com/file/d/1bQyFLVbxJWfMVekljYAttbBpUQ0EIVuA/view?usp=drivesdk",
  "302 SHOHRATGARH.pdf": "https://drive.google.com/file/d/1bt4nWe-hCgZEgoVFVjQ7IBUT-z2a_H-6/view?usp=drivesdk",
  "Shohratgarh (Domariyaganj Loksabha).pdf": "https://drive.google.com/file/d/1iuDl5Mchh5HrNtiaHbBTWh8ClfPT420B/view?usp=drivesdk",
  "307 Harraiya.pdf": "https://drive.google.com/file/d/19KgmlAM-2W3srZulm1j6nVGqVpWI6Dpu/view?usp=drivesdk",
  "311 Mahadeva.pdf": "https://drive.google.com/file/d/1Pody7Mr2GCzUesASqjQ0PgovXbYX7Ygs/view?usp=drivesdk",
  "312 Mehndawal.pdf": "https://drive.google.com/file/d/15wiNHd8KdrbDhqN80ssWejXdUGyAfxV1/view?usp=drivesdk",
  "Menhdawal (Sant Kabir Nagar Loksabha).pdf": "https://drive.google.com/file/d/1zRcFwONhONQYIUTLIdlJfBLROLSguiUZ/view?usp=drivesdk",
  "Menhdawal (Sant Kabir Nagar  Loksabha).pdf": "https://drive.google.com/file/d/1zRcFwONhONQYIUTLIdlJfBLROLSguiUZ/view?usp=drivesdk",
  "313 Khalilabad.pdf": "https://drive.google.com/file/d/19WZOHdKdmvwhnzq53AC_rsPn9W4Ez3mE/view?usp=drivesdk",
  "315 Pharenda.pdf": "https://drive.google.com/file/d/15aVm4xzG7s_KOlEyhzurgLIHZQReWo_g/view?usp=drivesdk",
  "Pharenda (Maharajganj Loksabha).pdf": "https://drive.google.com/file/d/1MXv_jWCOSc3_kzxxT2BOvn88l4Uaww2k/view?usp=drivesdk",
  "318 Maharajganj.pdf": "https://drive.google.com/file/d/1DfHidtAc-e1NFLR72X1pEzf7cAJokPBf/view?usp=drivesdk",
  "Maharajganj (Maharajganj Loksabha).pdf": "https://drive.google.com/file/d/1KMRi8gXGrfNlZtLRraFJoqd4BCNFtH_a/view?usp=drivesdk",
  "322 Gorakhpur Urban.pdf": "https://drive.google.com/file/d/1p54fXgWn09OcownNPDtpDacg6pI4dmOz/view?usp=drivesdk",
  "Gorakhpur Urban (Gorakhpur Loksabha).pdf": "https://drive.google.com/file/d/1xklbZp4f7gcIL4RWFynhO4GjgvRXzB1M/view?usp=drivesdk",
  "Gorakhpur Urban (Gorakhpur  Loksabha).pdf": "https://drive.google.com/file/d/1xklbZp4f7gcIL4RWFynhO4GjgvRXzB1M/view?usp=drivesdk",
  "323 Gorakhpur Rural.pdf": "https://drive.google.com/file/d/1Vnv5LcV-H4Ee7_TAJdYLpioXprrwLqZH/view?usp=drivesdk",
  "Gorakhpur Rural (Gorakhpur Loksabha).pdf": "https://drive.google.com/file/d/1RqqPNxF6l0IJhRG5oiDQCgYPQ2pXx5PJ/view?usp=drivesdk",
  "327 Bansgaon.pdf": "https://drive.google.com/file/d/13tWL2GYgzgr955eZeGRAmExZxaxRtPCf/view?usp=drivesdk",
  "Bansgaon (Bansgaon Loksabha).pdf": "https://drive.google.com/file/d/1XNOLhwkkfmuhVTKCqEmBE04dxkjF0478/view?usp=drivesdk",
  "329 Khadda.pdf": "https://drive.google.com/file/d/1zfylXLFjNplyfTH5NB-ij5MryVd0eGqT/view?usp=drivesdk",
  "Khadda (Kushinagar Loksabha).pdf": "https://drive.google.com/file/d/18ohbp6j_gTFNID7VtGSl41JjkUJSNA_e/view?usp=drivesdk",
  "Khadda  (Kushinagar  Loksabha).pdf": "https://drive.google.com/file/d/18ohbp6j_gTFNID7VtGSl41JjkUJSNA_e/view?usp=drivesdk",
  "331 Tamkuhiraj.pdf": "https://drive.google.com/file/d/1yU1A9T8EhfaPux6fX-RErTcgIpI2DW_h/view?usp=drivesdk",
  "Tamkuhi Raj (Deoria Loksabha).pdf": "https://drive.google.com/file/d/1PnudtLDPnwmdiVh1687TMuosDHsSoPry/view?usp=drivesdk",
  "332 fazilnagar.pdf": "https://drive.google.com/file/d/12yELUhruRvWdL5ExIrA7b2J0eK88bRmF/view?usp=drivesdk",
  "Fazilnagar (Deoria Loksabha).pdf": "https://drive.google.com/file/d/1MehbweLLSe0EOe0V77Z2YOwNyp5t-KJy/view?usp=drivesdk",
  "336 Rudrapur.pdf": "https://drive.google.com/file/d/1AqljZyDbn8prirFvUKT5gQnlhbGlDsAC/view?usp=drivesdk",
  "Rudrapur (Bansgaon Loksabha).pdf": "https://drive.google.com/file/d/1P3b6lJ_G-uMF0ktEjtQyt4Cx13oVRotm/view?usp=drivesdk",
  "340 Bhatpar Rani.pdf": "https://drive.google.com/file/d/1tO6-XspWDpyPRGR5cdBwuq0SA1y0kSU3/view?usp=drivesdk",
  "Bhatpar Rani (Salempur Loksabha).pdf": "https://drive.google.com/file/d/1dCJ8UnMWnYog93gL9Wc9HVAb4_n8dTgq/view?usp=drivesdk",
  "342 Barhaj.pdf": "https://drive.google.com/file/d/16UEOBYZ_gqVgFZ53poGOg47TROLqiYIX/view?usp=drivesdk",
  "Barhaj (Bansgaon Loksabha).pdf": "https://drive.google.com/file/d/1FcHtLZG0ANYns9bc3CPMY-kH_3K0AXkb/view?usp=drivesdk",
  "353 Madhuban.pdf": "https://drive.google.com/file/d/1nhuKDgxBkcTTq4JHEvRoNHxQGfnXluNg/view?usp=drivesdk",
  "Madhuban (Ghosi Loksabha).pdf": "https://drive.google.com/file/d/116Qo_MqIIAf1YA9MA7jO5G54uYxjAzH8/view?usp=drivesdk",
  "357 Belthara Road.pdf": "https://drive.google.com/file/d/1mfduXIc7TcGArjxdwM0DEhk_WyIowN3v/view?usp=drivesdk",
  "361 Ballia Nagar.pdf": "https://drive.google.com/file/d/10PoabE05anEgeiND384Ti43dr6tRuqk5/view?usp=drivesdk",
  "366 Jaunpur.pdf": "https://drive.google.com/file/d/1Fpn5uk5rUFcGyZjGrtp5pkGjjpUgQaT1/view?usp=drivesdk",
  "Jaunpur (Jaunpur Loksabha).pdf": "https://drive.google.com/file/d/1ql2_Y0q3FznwGZcXGHhp5T13rnd9EeEg/view?usp=drivesdk",
  "373 JAKHANIAN.pdf": "https://drive.google.com/file/d/1ElkkHCd0mw_Dl8lcezjA26VRnHfbKidI/view?usp=drivesdk",
  "377 Zahoorabad.pdf": "https://drive.google.com/file/d/1GnvByJRU5HguiQ5SaRB7-970Ek_-MfQi/view?usp=drivesdk",
  "380 Mughalsarai.pdf": "https://drive.google.com/file/d/1d2xfpmDwjjhD5FU2ksrMgNrKN1AVndHU/view?usp=drivesdk",
  "Mugalsarai (Chandauli Loksabha).pdf": "https://drive.google.com/file/d/1vidvlAuEqpl1jnTrH08ejMn7gcXxtmrJ/view?usp=drivesdk",
  "384 Pindra.pdf": "https://drive.google.com/file/d/1jR68THY1MV2IDRel95SvkOG01C8vdYzb/view?usp=drivesdk",
  "Pindra (Machhlishahr Loksabha).pdf": "https://drive.google.com/file/d/16bVhB2FAIrup9OVFIxaVJnklaffSfJ4A/view?usp=drivesdk",
  "387 Rohaniya.pdf": "https://drive.google.com/file/d/1TDuJd7QVkZvJLA6R5QbSPusdKMbiPh72/view?usp=drivesdk",
  "Rohania (Varanasi Loksabha).pdf": "https://drive.google.com/file/d/1KQBXQMQ5XoHXIa6rd3QpnTEs9nJg8vch/view?usp=drivesdk",
  "393 GYANPUR.pdf": "https://drive.google.com/file/d/1F6Udz3hIaR3rmT2mNc9I-37-eAg1Ri0N/view?usp=drivesdk",
  "Gyanpur (Bhadohi Loksabha).pdf": "https://drive.google.com/file/d/1yxXLDfNPvzDouCGJLqO4bQnzwRepV115/view?usp=drivesdk",
  "Gyanpur  (Bhadohi Loksabha).pdf": "https://drive.google.com/file/d/1yxXLDfNPvzDouCGJLqO4bQnzwRepV115/view?usp=drivesdk",
  "394 AURAI.pdf": "https://drive.google.com/file/d/1DDsW713HXR07Of5uQWCyZx5OwJpJDFA-/view?usp=drivesdk",
  "Aurai (Bhadohi Loksabha).pdf": "https://drive.google.com/file/d/1h19V8A9jaMJ7QK1F7bHChgOC3pGys11x/view?usp=drivesdk",
  "Aurai  (Bhadohi Loksabha).pdf": "https://drive.google.com/file/d/1h19V8A9jaMJ7QK1F7bHChgOC3pGys11x/view?usp=drivesdk",
  "397 MAJHAWAN.pdf": "https://drive.google.com/file/d/1MCGwEjW3bws0XciV2RPhzJ5U97avedBH/view?usp=drivesdk",
  "399 Marihan.pdf": "https://drive.google.com/file/d/1yI6jUxRQriRuKIOSVVEeTWCmL8cAILq9/view?usp=drivesdk",
  "403 Duddhi.pdf": "https://drive.google.com/file/d/1u5sup_7Uh5wQ68v-pRXdEDAGurjsp_Qk/view?usp=drivesdk"
};

const tabs = {
  "2022": {
    title: "Form 20 Analysis 2022",
    key: "form2022",
    description: "Assembly-level view of available 2022 Form 20 references."
  },
  "2024": {
    title: "Form 20 Analysis 2024",
    key: "form2024",
    description: "Assembly-level view of available 2024 Form 20 references."
  },
  report: {
    title: "Priliminary Reports",
    key: "report",
    description: "Assembly-level view of preliminary report documents."
  }
};

const assemblies = rawAssemblyData.map(([acNo, name, form2022, form2024, report]) => ({
  acNo,
  name,
  form2022,
  form2024,
  report,
  form2022Url: fileUrls[form2022] || "",
  form2024Url: fileUrls[form2024] || "",
  reportUrl: fileUrls[report] || ""
}));

const selectedByTab = {
  "2022": assemblies[0]?.acNo || "",
  "2024": assemblies.find((item) => hasAvailableFile(item.form2024))?.acNo || assemblies[0]?.acNo || "",
  report: assemblies.find((item) => hasAvailableFile(item.report))?.acNo || assemblies[0]?.acNo || ""
};

const coverageFilters = {
  search: "",
  form2022: "all",
  form2024: "all",
  report: "all"
};

function hasAvailableFile(value) {
  return Boolean(value && value.trim() && value.trim().toLowerCase() !== "form 20 not available");
}

function driveSearchUrl(filename) {
  return `https://drive.google.com/drive/search?q=${encodeURIComponent(filename)}`;
}

function buildAvailabilityTag(isAvailable) {
  return `<span class="availability-tag ${isAvailable ? "available" : "missing"}">${isAvailable ? "Available" : "Missing"}</span>`;
}

function renderHeroStats() {
  const stats = [
    {
      label: "Assemblies Listed",
      value: assemblies.length
    },
    {
      label: "2022 Form 20",
      value: assemblies.filter((item) => hasAvailableFile(item.form2022)).length
    },
    {
      label: "2024 Form 20",
      value: assemblies.filter((item) => hasAvailableFile(item.form2024)).length
    },
    {
      label: "Reports",
      value: assemblies.filter((item) => hasAvailableFile(item.report)).length
    }
  ];

  document.getElementById("hero-stats").innerHTML = stats
    .map(
      (stat) => `
        <article class="stats-card">
          <span class="meta-text">${stat.label}</span>
          <strong>${stat.value}</strong>
        </article>
      `
    )
    .join("");
}

function renderCoverageOverview() {
  const filteredAssemblies = getFilteredAssemblies();
  const coverageItems = [
    {
      label: "2022 coverage",
      available: filteredAssemblies.filter((item) => hasAvailableFile(item.form2022)).length,
      total: filteredAssemblies.length
    },
    {
      label: "2024 coverage",
      available: filteredAssemblies.filter((item) => hasAvailableFile(item.form2024)).length,
      total: filteredAssemblies.length
    },
    {
      label: "Report coverage",
      available: filteredAssemblies.filter((item) => hasAvailableFile(item.report)).length,
      total: filteredAssemblies.length
    }
  ];

  document.getElementById("coverage-grid").innerHTML = coverageItems
    .map(
      (item) => `
        <article class="metric-card">
          <span class="meta-text">${item.label}</span>
          <strong>${item.available}</strong>
          <p class="detail-note">${item.total - item.available} still missing from the current list</p>
        </article>
      `
    )
    .join("");

  document.getElementById("coverage-results-count").textContent = `${filteredAssemblies.length} of ${assemblies.length} assemblies shown`;

  document.getElementById("dataset-table-body").innerHTML = filteredAssemblies
    .map(
      (item) => `
        <tr>
          <td>${item.acNo}</td>
          <td>${item.name}</td>
          <td>${buildAvailabilityTag(hasAvailableFile(item.form2022))}</td>
          <td>${buildAvailabilityTag(hasAvailableFile(item.form2024))}</td>
          <td>${buildAvailabilityTag(hasAvailableFile(item.report))}</td>
        </tr>
      `
    )
    .join("");
}

function matchesAvailabilityFilter(value, filterValue) {
  if (filterValue === "all") {
    return true;
  }

  const available = hasAvailableFile(value);
  return filterValue === "available" ? available : !available;
}

function getFilteredAssemblies() {
  const searchTerm = coverageFilters.search.trim().toLowerCase();

  return assemblies.filter((item) => {
    const matchesSearch =
      !searchTerm ||
      item.acNo.toLowerCase().includes(searchTerm) ||
      item.name.toLowerCase().includes(searchTerm);

    return (
      matchesSearch &&
      matchesAvailabilityFilter(item.form2022, coverageFilters.form2022) &&
      matchesAvailabilityFilter(item.form2024, coverageFilters.form2024) &&
      matchesAvailabilityFilter(item.report, coverageFilters.report)
    );
  });
}

function bindCoverageFilters() {
  const searchInput = document.getElementById("coverage-search");
  const filter2022 = document.getElementById("coverage-filter-2022");
  const filter2024 = document.getElementById("coverage-filter-2024");
  const filterReport = document.getElementById("coverage-filter-report");

  searchInput.addEventListener("input", (event) => {
    coverageFilters.search = event.target.value;
    renderCoverageOverview();
  });

  filter2022.addEventListener("change", (event) => {
    coverageFilters.form2022 = event.target.value;
    renderCoverageOverview();
  });

  filter2024.addEventListener("change", (event) => {
    coverageFilters.form2024 = event.target.value;
    renderCoverageOverview();
  });

  filterReport.addEventListener("change", (event) => {
    coverageFilters.report = event.target.value;
    renderCoverageOverview();
  });
}

function populateSelects() {
  Object.keys(tabs).forEach((tabId) => {
    const select = document.getElementById(`assembly-select-${tabId}`);
    select.innerHTML = assemblies
      .map(
        (item) =>
          `<option value="${item.acNo}">${item.acNo} - ${item.name}</option>`
      )
      .join("");

    select.value = selectedByTab[tabId];
    select.addEventListener("change", (event) => {
      selectedByTab[tabId] = event.target.value;
      renderTab(tabId);
    });
  });
}

function statusTone(score) {
  if (score >= 3) {
    return { className: "available", label: "Strong coverage" };
  }
  if (score === 2) {
    return { className: "partial", label: "Partial coverage" };
  }
  return { className: "missing", label: "Needs follow-up" };
}

function renderFileValue(filename, url, isAvailable) {
  if (!isAvailable) {
    return "No file reference listed.";
  }

  if (!url) {
    return `${filename} (direct link not mapped yet)`;
  }

  return `<a href="${url}" target="_blank" rel="noreferrer">${filename}</a>`;
}

function renderQuickLink(title, filename, url, isAvailable) {
  if (!isAvailable) {
    return `
      <article class="quick-link">
        <span class="link-title">${title}</span>
        <span class="meta-text">No file reference available yet.</span>
      </article>
    `;
  }

  return `
    <article class="quick-link">
      <span class="link-title">${title}</span>
      <span>${filename}</span>
      <a href="${url || driveSearchUrl(filename)}" target="_blank" rel="noreferrer">${url ? "Open file directly" : "Search in Google Drive"}</a>
    </article>
  `;
}

function renderTab(tabId) {
  const tab = tabs[tabId];
  const assembly = assemblies.find((item) => item.acNo === selectedByTab[tabId]);
  const container = document.getElementById(`panel-content-${tabId}`);

  if (!assembly) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No assembly selected</h3>
        <p>Please choose an assembly to review the available files.</p>
      </div>
    `;
    return;
  }

  const currentValue = assembly[tab.key];
  const currentAvailable = hasAvailableFile(currentValue);
  const availabilityScore = [assembly.form2022, assembly.form2024, assembly.report].filter(hasAvailableFile).length;
  const tone = statusTone(availabilityScore);

  container.innerHTML = `
    <section class="summary-banner">
      <p class="section-kicker">${tab.title}</p>
      <h3>${assembly.acNo} - ${assembly.name}</h3>
      <p>${tab.description}</p>
    </section>

    <div class="metrics-grid">
      <article class="metric-card">
        <span class="meta-text">Selected tab status</span>
        <strong>${currentAvailable ? "Available" : "Missing"}</strong>
        <p class="detail-note">${currentAvailable ? (assembly[`${tab.key}Url`] ? "Direct file link mapped in Google Drive." : "File name available but direct link is not mapped yet.") : "No linked file listed for this tab."}</p>
      </article>
      <article class="metric-card">
        <span class="meta-text">Cross-document score</span>
        <strong>${availabilityScore}/3</strong>
        <p class="detail-note">Availability across 2022, 2024, and report references.</p>
      </article>
      <article class="metric-card">
        <span class="meta-text">Assessment</span>
        <strong>${tone.label}</strong>
        <p class="detail-note">${currentAvailable ? "This seat has a file reference in the selected tab." : "This seat still needs a file reference in the selected tab."}</p>
      </article>
    </div>

    <div class="detail-grid">
      <article class="detail-card">
        <span class="status-pill ${currentAvailable ? "available" : "missing"}">${currentAvailable ? "Selected file ready" : "Selected file missing"}</span>
        <h4>${tab.title}</h4>
        <p>${renderFileValue(currentValue, assembly[`${tab.key}Url`], currentAvailable)}</p>
      </article>
      <article class="detail-card">
        <span class="status-pill ${hasAvailableFile(assembly.form2022) ? "available" : "missing"}">${hasAvailableFile(assembly.form2022) ? "2022 available" : "2022 missing"}</span>
        <h4>2022 Form 20</h4>
        <p>${renderFileValue(assembly.form2022, assembly.form2022Url, hasAvailableFile(assembly.form2022))}</p>
      </article>
      <article class="detail-card">
        <span class="status-pill ${hasAvailableFile(assembly.form2024) ? "available" : "missing"}">${hasAvailableFile(assembly.form2024) ? "2024 available" : "2024 missing"}</span>
        <h4>2024 Form 20</h4>
        <p>${renderFileValue(assembly.form2024, assembly.form2024Url, hasAvailableFile(assembly.form2024))}</p>
      </article>
      <article class="detail-card">
        <span class="status-pill ${hasAvailableFile(assembly.report) ? "available" : "missing"}">${hasAvailableFile(assembly.report) ? "Report available" : "Report missing"}</span>
        <h4>Priliminary Report</h4>
        <p>${renderFileValue(assembly.report, assembly.reportUrl, hasAvailableFile(assembly.report))}</p>
      </article>
    </div>

    <div class="quick-links">
      ${renderQuickLink("2022 Form 20 reference", assembly.form2022, assembly.form2022Url, hasAvailableFile(assembly.form2022))}
      ${renderQuickLink("2024 Form 20 reference", assembly.form2024, assembly.form2024Url, hasAvailableFile(assembly.form2024))}
      ${renderQuickLink("Preliminary report reference", assembly.report, assembly.reportUrl, hasAvailableFile(assembly.report))}
    </div>
  `;
}

function activateTab(tabId) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    const isActive = button.dataset.tab === tabId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const isActive = panel.dataset.panel === tabId;
    panel.classList.toggle("active", isActive);
    panel.hidden = !isActive;
  });

  renderTab(tabId);
}

function bindTabs() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => activateTab(button.dataset.tab));
  });
}

function init() {
  renderHeroStats();
  populateSelects();
  bindCoverageFilters();
  renderCoverageOverview();
  bindTabs();
  Object.keys(tabs).forEach(renderTab);
  activateTab("2022");
}

init();

// Mũ và giày đè lên người. mu, gi: ô ảnh img/mu<người>_<bộ>, img/gi<người>_<bộ> [x,y,w,h]; xoa: vùng tóc cũ phải xoá trước khi đội mũ.
// dau, chan: đặt ô ấy lên từng thân [tỉ lệ, dời x, dời y]; chan có thêm đường cắt quanh cổ chân. Khung gốc: mũ 640x640, giày 640x512.
window.MAC = {"mu":{"0thuong":[231,86,215,285],"0tc":[245,86,160,214],"0cn":[238,67,206,295],"0dt":[204,82,247,301],"0tm":[242,74,167,226],"0ml":[200,64,247,308],"0lt":[230,84,223,287],"0hs":[242,52,173,258],"0tn":[191,44,247,257],"1thuong":[126,121,321,375],"1tc":[131,108,257,252],"1cn":[119,105,269,255],"1dt":[138,125,282,349],"1tm":[129,101,261,259],"1ml":[100,73,328,367],"1lt":[146,119,297,327],"1hs":[124,89,263,271],"1tn":[95,58,294,303]},"gi":{"0thuong":[33,94,541,332],"0tc":[38,94,537,328],"0cn":[56,81,506,343],"0dt":[36,87,537,339],"0tm":[39,52,535,374],"0ml":[38,67,533,359],"0lt":[40,94,529,332],"0hs":[46,89,528,337],"0tn":[43,85,524,337],"1thuong":[258,258,180,183],"1tc":[257,258,195,178],"1cn":[233,221,198,232],"1dt":[252,236,176,214],"1tm":[241,237,194,215],"1ml":[236,237,208,213],"1lt":[261,258,176,182],"1hs":[251,246,182,208],"1tn":[243,237,203,214]},"xoa":{"0":[230,66,185,218],"1":[109,75,287,269]},"dau":{"nv0sbothuong":[0.997,-32.5,-74.0],"nv0sbotc":[0.979,26.3,-71.3],"nv0sbocn":[0.9895,-28.6,-74.1],"nv0sbodt":[0.997,-18.5,-75.5],"nv0sbotm":[0.9875,35.0,-73.5],"nv0sboml":[0.997,3.5,-77.5],"nv0sbolt":[0.995,-23.4,-71.5],"nv0sbohs":[0.997,-21.5,-75.5],"nv0sbotn":[0.996,-26.7,-74.3],"nv0":[0.9955,159.2,-74.8],"nv0w1":[0.9915,129.8,-70.8],"nv0w2":[0.8785,126.2,195.4],"nv0w3":[0.9695,39.8,-70.5],"nv1sbothuong":[0.996,-56.9,-82.6],"nv1sbotc":[0.9975,48.2,-84.6],"nv1sbocn":[0.9965,-15.5,-87.8],"nv1sbodt":[0.991,6.6,-80.6],"nv1sbotm":[0.994,64.7,-82.0],"nv1sboml":[0.9965,-14.0,-80.8],"nv1sbolt":[0.9955,-39.2,-83.5],"nv1sbohs":[0.9965,50.0,-85.8],"nv1sbotn":[0.992,-58.2,-80.9],"nv1":[0.9955,-0.7,-92.7],"nv1w0":[0.9955,216.3,-89.7],"nv1w1":[0.9955,89.3,15.3],"nv1w2":[0.8905,136.7,125.0],"nv0scgb":[0.9962,-49.6,-89.9],"nv0scgc":[0.9983,-18.8,-94.6],"nv0scge":[0.9779,53.7,-54.7],"nv0scgf":[0.945,83.2,-27.0],"nv1scgb":[0.9812,-52.0,-127.7],"nv1scgc":[0.975,39.2,-127.7],"nv1scge":[0.9854,142.6,-61.8],"nv1scgf":[0.9892,101.2,-36.8]},"chan":{"nv0sbocn":[1.0168,-33.7,1233.5,[[20,104,250,104],[400,118,425,134,455,134,515,116,570,116]]],"nv0sbodt":[1.005,-22.0,1248.2,[[20,296,100,296,112,278,135,275,205,302,260,312],[440,300,466,292,500,286,535,276,575,276]]],"nv0sbohs":[1.0045,-23.9,1233.4,[[15,300,100,300,125,106,250,106],[405,118,430,130,470,122,515,112,530,300,575,300]]],"nv0sbolt":[1.012,-29.0,1250.2,[[15,300,110,300,128,205,140,207,158,240,200,247,260,262],[440,262,455,252,520,243,560,240]]],"nv0sboml":[1.0003,2.9,1236.4,[[15,300,100,300,120,100,245,98],[395,106,425,114,520,104,570,104]]],"nv0sbotc":[0.9862,22.0,1251.5,[[15,300,95,300,104,216,125,245,200,258,260,268],[440,276,470,272,530,264,575,262]]],"nv0sbothuong":[1.0045,-30.9,1232.9,[[15,300,100,300,125,122,250,118],[400,128,430,144,515,136,570,130]]],"nv0sbotm":[1.0017,29.5,1244.4,[[15,300,105,300,125,240,200,252,260,262],[440,282,470,276,540,262,570,300]]],"nv0sbotn":[1.0055,-30.4,1237.5,[[15,300,100,300,112,248,135,258,205,274,260,284],[440,284,500,272,535,262,575,262]]],"nv1sbocn":[1.014,-21.3,1216.2,[[255,276,315,276,325,262,345,258,400,256,425,256]]],"nv1sbodt":[1.0015,3.1,1256.4,[[258,303,320,305,360,300,395,292,425,290]]],"nv1sbohs":[0.994,50.0,1228.8,[[255,276,300,276,330,264,350,258,395,254,425,254]]],"nv1sbolt":[1.0003,-44.3,1239.9,[[255,292,283,290,290,274,320,274,385,264,419,262,425,300]]],"nv1sboml":[1.0083,-17.9,1228.9,[[255,276,315,276,325,262,345,258,400,256,425,256]]],"nv1sbotc":[0.9957,48.6,1232.6,[[262,282,380,280,425,272]]],"nv1sbothuong":[1.0153,-63.1,1222.7,[[255,268,315,268,325,262,350,262,395,258,425,258]]],"nv1sbotm":[1.0032,61.6,1228.8,[[258,276,330,284,385,282,425,276]]],"nv1sbotn":[1.0003,-60.3,1232.9,[[250,284,300,290,360,282,425,274]]]}};
// trong trận: xoa = đường bỏ tóc và trâm cũ, dau = đầu của từng khung, de = mặt nạ giày để nhuộm theo mau
window.MAC.tran = {"o":[150,150,25,45],"thu":["cn","dt","hs","lt","ml","tc","thuong","tm","tn"],"xoa":{"0":[[-40,-70,150,-70,150,24.3,-40,40.9]],"1":[[-40,-70,150,-70,150,-7.7,-40,63.7],[10,28,20,28,20,66,10,66]]},"mau":{"cn":"#f2f6ff","dt":"#3b7059","hs":"#9b2e50","lt":"#ffffff","ml":"#f8b346","tc":"#ffffff","thuong":"#ffe4a4","tm":"#4a3737","tn":"#a85b34"},"dau":{"nv0sbothuong":[0.976,-7.7,2.0],"nv0sbotc":[0.982,8.4,2.8],"nv0sbocn":[1.042,-3.6,-1.8],"nv0sbodt":[0.982,5.3,4.8],"nv0sbotm":[0.95,7.7,1.1],"nv0sboml":[0.95,5.7,3.6],"nv0sbolt":[1.039,17.6,1.3],"nv0sbohs":[0.967,-10.5,7.4],"nv0sbotn":[0.982,2.4,2.3],"nv0w2":[0.95,3.7,-1.4],"nv0w2x1":[0.944,25.1,-2.1],"nv0w2x2":[0.948,15.8,-1.3],"nv0w2x3":[0.948,33.8,-2.3],"nv0w2x4":[0.95,29.7,-1.4],"nv0":[0.992,-7.4,0.8],"nv0x1":[0.998,36.1,0.6],"nv0x2":[1.028,22.9,-0.2],"nv0x3":[1.028,38.9,-0.2],"nv0x4":[1.027,25.0,-0.2],"nv0w1":[0.974,-6.6,0.1],"nv0w1x1":[0.976,16.3,0.0],"nv0w1x2":[0.979,13.5,0.4],"nv0w1x3":[0.976,23.3,0.0],"nv0w1x4":[0.978,13.6,-0.1],"nv0w3":[1.017,12.2,0.3],"nv0w3x1":[1.025,40.1,-0.1],"nv0w3x2":[1.017,12.2,0.3],"nv0w3x3":[1.017,46.2,0.3],"nv0w3x4":[1.025,33.1,-0.1],"nv0sbothuongx1":[0.98,0.9,1.8],"nv0sbothuongx2":[0.98,3.9,1.8],"nv0sbothuongx3":[0.98,12.9,1.8],"nv0sbothuongx4":[0.98,6.9,1.8],"nv0sbotcx1":[1.0,46.5,2.0],"nv0sbotcx2":[0.982,36.4,2.8],"nv0sbotcx3":[1.0,63.5,2.0],"nv0sbotcx4":[0.982,52.4,2.8],"nv0sbocnx1":[1.042,44.4,-1.8],"nv0sbocnx2":[1.055,28.5,-2.3],"nv0sbocnx3":[1.042,59.4,-1.8],"nv0sbocnx4":[0.992,53.6,0.3],"nv0sbodtx1":[0.955,43.9,6.0],"nv0sbodtx2":[0.982,29.4,4.8],"nv0sbodtx3":[0.982,44.3,4.8],"nv0sbodtx4":[0.955,43.9,6.0],"nv0sbotmx1":[0.945,56.1,1.4],"nv0sbotmx2":[0.955,41.9,1.0],"nv0sbotmx3":[0.967,53.9,0.4],"nv0sbotmx4":[0.959,45.6,0.8],"nv0sbomlx1":[0.967,11.9,2.4],"nv0sbomlx2":[0.945,15.1,3.4],"nv0sbomlx3":[0.957,23.7,2.3],"nv0sbomlx4":[0.945,20.1,3.4],"nv0sboltx1":[1.025,66.7,1.9],"nv0sboltx2":[1.033,55.0,1.6],"nv0sboltx3":[1.05,73.8,0.8],"nv0sboltx4":[1.0,67.5,2.5],"nv0sbohsx1":[0.942,29.3,8.0],"nv0sbohsx2":[0.948,18.8,8.2],"nv0sbohsx3":[0.944,31.6,7.9],"nv0sbohsx4":[0.967,15.0,7.4],"nv0sbotnx1":[0.982,47.4,2.8],"nv0sbotnx2":[0.982,35.4,2.8],"nv0sbotnx3":[0.982,45.4,2.8],"nv0sbotnx4":[1.021,47.0,1.1],"nv1sbothuong":[0.961,-3.5,2.6],"nv1sbotc":[0.955,29.3,0.4],"nv1sbocn":[0.942,11.4,5.1],"nv1sbodt":[0.955,7.8,3.4],"nv1sbotm":[0.95,31.0,-2.9],"nv1sboml":[0.957,2.6,2.8],"nv1sbolt":[0.942,9.4,2.1],"nv1sbohs":[0.969,21.6,-2.3],"nv1sbotn":[0.978,4.1,1.1],"nv1w2":[0.942,29.4,-0.4],"nv1w2x1":[0.959,43.1,-1.8],"nv1w2x2":[0.959,35.1,-1.3],"nv1w2x3":[0.959,43.1,-1.8],"nv1w2x4":[0.959,28.1,-1.8],"nv1w0":[0.942,20.4,0.1],"nv1w0x1":[0.942,41.4,0.1],"nv1w0x2":[0.953,34.9,-0.0],"nv1w0x3":[0.942,44.4,0.1],"nv1w0x4":[0.942,42.4,0.6],"nv1w1":[0.965,18.8,-0.1],"nv1w1x1":[0.965,44.8,-0.1],"nv1w1x2":[0.948,27.1,1.3],"nv1w1x3":[0.962,60.9,0.0],"nv1w1x4":[0.962,37.9,0.0],"nv1":[0.962,23.9,1.0],"nv1x1":[0.974,49.3,1.4],"nv1x2":[0.962,50.9,1.0],"nv1x3":[0.945,64.8,1.9],"nv1x4":[0.962,54.9,1.0],"nv1sbothuongx1":[0.959,11.6,2.7],"nv1sbothuongx2":[0.992,9.9,0.4],"nv1sbothuongx3":[0.961,27.5,2.6],"nv1sbothuongx4":[0.961,17.5,2.6],"nv1sbotcx1":[0.955,58.3,0.4],"nv1sbotcx2":[0.955,57.8,0.4],"nv1sbotcx3":[0.955,69.3,0.4],"nv1sbotcx4":[0.955,59.8,0.4],"nv1sbocnx1":[0.957,46.6,4.8],"nv1sbocnx2":[0.953,37.9,5.0],"nv1sbocnx3":[0.945,57.2,5.9],"nv1sbocnx4":[0.95,51.0,5.7],"nv1sbodtx1":[0.955,38.8,3.4],"nv1sbodtx2":[0.955,39.8,3.4],"nv1sbodtx3":[0.955,39.8,3.4],"nv1sbodtx4":[0.963,40.4,3.0],"nv1sbotmx1":[0.944,59.3,-2.5],"nv1sbotmx2":[0.955,61.8,-3.1],"nv1sbotmx3":[0.955,73.8,-3.1],"nv1sbotmx4":[0.944,61.3,-2.5],"nv1sbomlx1":[1.0,16.5,-0.0],"nv1sbomlx2":[0.955,27.8,2.4],"nv1sbomlx3":[0.957,26.6,2.8],"nv1sbomlx4":[1.0,21.0,-0.0],"nv1sboltx1":[0.942,47.4,2.1],"nv1sboltx2":[0.942,33.4,2.1],"nv1sboltx3":[0.942,40.4,2.1],"nv1sboltx4":[0.942,50.4,2.1],"nv1sbohsx1":[0.969,51.6,-2.3],"nv1sbohsx2":[0.97,54.5,-2.4],"nv1sbohsx3":[0.967,63.6,-2.3],"nv1sbohsx4":[0.967,55.6,-2.3],"nv1sbotnx1":[0.955,41.8,2.4],"nv1sbotnx2":[0.955,34.8,2.4],"nv1sbotnx3":[0.971,36.5,1.5],"nv1sbotnx4":[0.955,49.3,2.4],"nv0scgc":[0.924,9.7,-0.3],"nv0scgcx1":[0.924,61.7,-0.3],"nv0scgcx2":[0.926,50.6,-0.4],"nv0scgcx3":[0.924,61.7,-0.3],"nv0scgcx4":[0.926,50.6,-0.4],"nv0scge":[0.917,9.5,6.7],"nv0scgex1":[0.952,61.1,5.2],"nv0scgex2":[0.927,65.7,6.3],"nv0scgex3":[0.952,61.1,5.2],"nv0scgex4":[0.927,65.7,6.3],"nv0scgf":[0.913,0.9,10.4],"nv0scgfx1":[0.91,59.4,10.5],"nv0scgfx2":[0.91,43.2,10.5],"nv0scgfx3":[0.91,59.4,10.5],"nv0scgfx4":[0.91,43.2,10.5],"nv1scgc":[0.975,36.5,-6.8],"nv1scgcx1":[0.985,77.0,-7.3],"nv1scgcx2":[0.975,68.5,-6.8],"nv1scgcx3":[0.985,77.0,-7.3],"nv1scgcx4":[0.975,68.5,-6.8],"nv1scge":[0.91,47.0,7.3],"nv1scgex1":[0.914,75.8,7.1],"nv1scgex2":[0.91,83.0,7.8],"nv1scgex3":[0.914,75.8,7.1],"nv1scgex4":[0.91,83.0,7.8],"nv1scgf":[0.91,38.0,15.6],"nv1scgfx1":[0.915,80.0,15.4],"nv1scgfx2":[0.915,86.7,15.4],"nv1scgfx3":[0.915,80.0,15.4],"nv1scgfx4":[0.915,86.7,15.4]},"de":{"nv0sbocn":[0,136,73,15,276],"nv0sbocnx1":[138,207,106,50,266],"nv0sbocnx2":[347,32,49,95,309],"nv0sbocnx3":[381,209,114,38,266],"nv0sbocnx4":[592,42,101,123,263],"nv0sbodt":[0,152,86,0,274],"nv0sbodtx1":[154,174,112,39,255],"nv0sbodtx2":[330,97,114,66,241],"nv0sbodtx3":[429,168,114,29,253],"nv0sbodtx4":[599,54,81,98,274],"nv0sbohs":[0,125,99,7,261],"nv0sbohsx1":[127,143,122,47,239],"nv0sbohsx2":[272,27,50,74,301],"nv0sbohsx3":[301,188,103,20,258],"nv0sbohsx4":[491,29,50,75,304],"nv0sbolt":[0,173,47,0,313],"nv0sboltx1":[175,249,108,21,273],"nv0sboltx2":[426,75,86,88,279],"nv0sboltx3":[503,207,110,41,278],"nv0sboltx4":[712,78,81,90,298],"nv0sboml":[0,116,81,18,280],"nv0sbomlx1":[118,149,121,23,238],"nv0sbomlx2":[269,60,111,57,238],"nv0sbomlx3":[331,180,106,5,255],"nv0sbomlx4":[513,26,50,68,306],"nv0sbotc":[0,132,64,6,296],"nv0sbotcx1":[134,164,114,44,253],"nv0sbotcx2":[300,65,84,70,272],"nv0sbotcx3":[367,182,122,38,240],"nv0sbotcx4":[551,44,86,100,269],"nv0sbothuong":[0,128,86,9,274],"nv0sbothuongx1":[130,157,123,21,236],"nv0sbothuongx2":[289,31,50,60,291],"nv0sbothuongx3":[322,184,111,0,251],"nv0sbothuongx4":[508,32,50,65,302],"nv0sbotm":[0,150,84,1,276],"nv0sbotmx1":[152,189,115,44,251],"nv0sbotmx2":[343,69,95,82,258],"nv0sbotmx3":[414,178,117,40,245],"nv0sbotmx4":[594,50,84,97,273],"nv0sbotn":[0,120,81,17,279],"nv0sbotnx1":[122,205,106,14,261],"nv0sbotnx2":[329,51,103,58,250],"nv0sbotnx3":[382,185,113,19,258],"nv0sbotnx4":[569,59,96,98,257],"nv1sbocn":[0,108,92,14,244],"nv1sbocnx1":[110,171,99,42,241],"nv1sbocnx2":[283,25,41,66,284],"nv1sbocnx3":[310,167,103,34,237],"nv1sbocnx4":[479,45,49,83,272],"nv1sbodt":[0,127,86,18,250],"nv1sbodtx1":[129,165,88,33,257],"nv1sbodtx2":[296,51,84,85,252],"nv1sbodtx3":[349,169,92,22,257],"nv1sbodtx4":[520,38,69,99,262],"nv1sbohs":[0,119,84,24,252],"nv1sbohsx1":[121,175,100,42,236],"nv1sbohsx2":[298,25,41,71,291],"nv1sbohsx3":[325,171,96,38,239],"nv1sbohsx4":[498,35,73,99,249],"nv1sbolt":[0,132,69,5,267],"nv1sboltx1":[134,172,96,25,248],"nv1sboltx2":[308,47,74,64,258],"nv1sboltx3":[357,165,101,15,244],"nv1sboltx4":[524,44,75,96,261],"nv1sboml":[0,111,84,6,253],"nv1sbomlx1":[113,163,106,9,241],"nv1sbomlx2":[278,35,99,48,224],"nv1sbomlx3":[315,173,106,0,245],"nv1sbomlx4":[490,27,42,59,285],"nv1sbotc":[0,102,81,40,255],"nv1sbotcx1":[104,161,95,44,241],"nv1sbotcx2":[267,51,84,64,241],"nv1sbotcx3":[320,167,99,41,239],"nv1sbotcx4":[489,51,51,86,274],"nv1sbothuong":[0,108,81,0,255],"nv1sbothuongx1":[110,153,105,2,238],"nv1sbothuongx2":[265,26,114,34,212],"nv1sbothuongx3":[293,164,102,0,236],"nv1sbothuongx4":[459,27,42,58,279],"nv1sbotm":[0,119,73,34,263],"nv1sbotmx1":[121,162,96,48,249],"nv1sbotmx2":[285,47,81,98,248],"nv1sbotmx3":[334,163,91,51,254],"nv1sbotmx4":[499,24,41,115,290],"nv1sbotn":[0,117,55,9,281],"nv1sbotnx1":[119,171,107,22,241],"nv1sbotnx2":[292,41,99,52,240],"nv1sbotnx3":[335,164,108,15,241],"nv1sbotnx4":[501,44,75,96,261]}};
// Nhân vật động ở Sảnh: một tấm ảnh đã tách nền, tóc áo bay, thở, chớp mắt, hào quang ôm thân. Đổi ảnh: thay img/nv0|1.webp và một hàng trong C.
{
const V = window.Ve;
// tọa độ theo điểm ảnh của ảnh gốc: e = hai mắt, es = cỡ mắt, ea = góc nghiêng mắt, el = mép mắt, skin = màu mí, cx = trục thân, hx = tâm đầu, hr = mép mặt và mép tóc, neck, waist, sw = đoạn cứng không bay, kr = bán kính giữ cứng
// khóa là tên ảnh. Thêm dáng riêng cho một cảnh giới: thêm img/nv0r3.webp và hàng nv0r3 (r0 phàm nhân, r1 Luyện Khí ... r5 Hóa Thần)
const C = {
  nv0w3: {w:868,h:1685,e:[324.5,164.5,372,162.5],es:.92,ea:-.04,el:[-3.6,0,0,4.6],skin:[.5,.35,.285],cx:370,hx:348,hr:[60,100],neck:255,waist:660,sw:[240,690,255,470],kr:170,gs:2,male:1},
  nv0w1: {w:853,h:1669,e:[420,170.5,468.5,167.5],es:.92,ea:-.04,el:[-3.6,0,0,4.6],skin:[.5,.35,.285],cx:430,hx:443,hr:[60,100],neck:262,waist:625,sw:[275,1280,15,40],kr:100,gs:2,male:1},
  nv1w1: {w:789,h:1805,e:[344,328,403,301],es:1.55,ea:-.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:455,hx:377,hr:[80,135],neck:413,waist:735,sw:[610,1550,660,50],kr:120,bh:1730,hy:320,male:0},
  nv1w0: {w:933,h:1629,e:[472,223,532,195],es:1.57,ea:-.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:585,hx:505,hr:[80,135],neck:310,waist:605,sw:[345,810,15,1612],kr:10,male:0},
  nv0w2: {w:838,h:1800,e:[383,409,426,407.5],es:.84,ea:0,el:[-3.6,0,0,4.6],skin:[.5,.35,.285],cx:385,hx:405,hr:[52,94],neck:490,waist:828,sw:[105,1755,82,0],kr:10,gs:.8,ts:[84,385,75,670],bh:1690,hy:405,male:1},
  nv1w2: {w:787,h:1820,e:[366,406,419,379],es:1.42,ea:-.46,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:455,hx:397,hr:[74,124],neck:483,waist:766,sw:[134,1800,112,0],kr:10,gs:.8,ts:[118,425,75,670],bh:1710,hy:390,male:0},
  nv0: { w:846,h:1656,e:[453,167,502,166],es:.95,ea:0,el:[-3.6,0,0,4.6],skin:[.5,.35,.285],cx:455,hx:478,hr:[60,108],neck:270,waist:610,sw:[235,875,5,1345],kr:0, male:1 },
  nv1: { w:619,h:1625,e:[256,219,313,191],es:1.55,ea:-.46,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:345,hx:290,hr:[80,135],neck:305,waist:602,sw:[60,985,95,850],kr:50, male:0 },
};
/*GHEP*/
// B = người mặc trang phục, tay không; K = vũ khí
const B = {
  nv1sbothuong: {w:487,h:1673,tay:[0,758,82,96],g:[38,804],e:[197,230,258,201.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:263,hx:228,hr:[78,130],neck:325,waist:583,hy:210,male:0},
  nv0scgb: {w:581,h:1644,tay:[8,790,76,92],g:[47,842],e:[243,151.5,289.7,150.7],es:0.90,ea:-0.02,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:269,hx:266,hr:[60,100],neck:241,waist:608,hy:159,male:1},
  nv0scgc: {w:671,h:1637,tay:[28,778,80,104],g:[70,842],e:[273,147,323.7,146],es:0.98,ea:-0.02,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:301,hx:298,hr:[60,100],neck:236,waist:604,hy:154,male:1},
  nv0scge: {w:871,h:1690,tay:[84,795,80,106],g:[118,860],e:[342,182,388.7,181],es:0.90,ea:-0.02,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:368,hx:365,hr:[60,100],neck:272,waist:638,hy:190,male:1},
  nv0scgf: {w:930,h:1747,tay:[108,848,86,92],g:[148,898],e:[360,202,406.6,201],es:0.90,ea:-0.02,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:386,hx:383,hr:[60,100],neck:292,waist:658,hy:210,male:1},
  nv1scgb: {w:539,h:1601,tay:[0,785,74,82],g:[40,828],e:[201,178,258,152.5],es:1.52,ea:-0.42,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:264,hx:230,hr:[78,130],neck:274,waist:532,hy:160,male:0},
  nv1scgc: {w:678,h:1606,tay:[82,765,78,102],g:[120,820],e:[289.7,177,348,151.7],es:1.54,ea:-0.41,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:354,hx:319,hr:[78,130],neck:273,waist:531,hy:159,male:0},
  nv1scge: {w:891,h:1715,tay:[184,850,78,102],g:[222,922],e:[398,246,454.7,219.7],es:1.52,ea:-0.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:461,hx:426,hr:[78,130],neck:342,waist:600,hy:228,male:0},
  nv1scgf: {w:829,h:1738,tay:[156,885,76,86],g:[187,932],e:[355.3,272,412.7,246],es:1.53,ea:-0.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:419,hx:384,hr:[78,130],neck:368,waist:626,hy:254,male:0},
  nv1sbotc: {w:702,h:1674,tay:[102,757,86,96],g:[144,803],e:[303,228,364,199.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:369,hx:334,hr:[78,130],neck:323,waist:581,hy:208,male:0},
  nv1sbocn: {w:550,h:1666,tay:[38,754,86,96],g:[80,800],e:[239,224,300,195.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:305,hx:270,hr:[78,130],neck:319,waist:579,hy:204,male:0},
  nv1sbodt: {w:648,h:1701,tay:[58,758,86,96],g:[100,804],e:[259,230,320,201.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:325,hx:290,hr:[78,130],neck:325,waist:584,hy:210,male:0},
  nv1sbotm: {w:709,h:1674,tay:[116,757,86,96],g:[158,803],e:[318,230,379,201.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:384,hx:348,hr:[78,130],neck:325,waist:583,hy:210,male:0},
  nv1sboml: {w:624,h:1676,tay:[39,759,86,96],g:[81,805],e:[240,231,301,202.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:306,hx:270,hr:[78,130],neck:326,waist:584,hy:211,male:0},
  nv1sbolt: {w:560,h:1683,tay:[2,770,86,96],g:[44,816],e:[215,228,276,199.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:281,hx:246,hr:[78,130],neck:323,waist:583,hy:208,male:0},
  nv1sbohs: {w:669,h:1669,tay:[103,754,86,96],g:[145,800],e:[305,227,366,198.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:371,hx:336,hr:[78,130],neck:322,waist:580,hy:207,male:0},
  nv1sbotn: {w:514,h:1677,tay:[0,762,81,96],g:[37,808],e:[195,230,256,201.5],es:1.63,ea:-0.44,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:261,hx:226,hr:[78,130],neck:325,waist:584,hy:210,male:0},
  nv0sbothuong: {w:570,h:1661,tay:[7,802,82,86],g:[49,834],e:[260.8,167.8,309.7,165.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:288,hx:285,hr:[60,100],neck:255,waist:622,hy:174,male:1},
  nv0sbotc: {w:852,h:1671,tay:[49,689,82,98],g:[90,738],e:[313.8,165.8,362.7,163.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:341,hx:338,hr:[60,100],neck:253,waist:621,hy:172,male:1},
  nv0sbocn: {w:562,h:1668,tay:[0,690,78,98],g:[37,739],e:[261.8,165.8,310.7,163.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:289,hx:286,hr:[60,100],neck:253,waist:618,hy:172,male:1},
  nv0sbodt: {w:684,h:1676,tay:[7,686,82,98],g:[48,735],e:[274.8,166.8,323.7,164.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:302,hx:299,hr:[60,100],neck:254,waist:621,hy:173,male:1},
  nv0sbotm: {w:853,h:1671,tay:[58,687,82,98],g:[99,736],e:[325.8,165.8,374.7,163.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:353,hx:350,hr:[60,100],neck:253,waist:623,hy:172,male:1},
  nv0sboml: {w:643,h:1663,tay:[31,686,82,98],g:[72,735],e:[296.8,164.8,345.7,162.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:324,hx:321,hr:[60,100],neck:252,waist:620,hy:171,male:1},
  nv0sbolt: {w:639,h:1681,tay:[3,696,82,98],g:[44,745],e:[268.8,169.8,317.7,167.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:296,hx:293,hr:[60,100],neck:257,waist:628,hy:176,male:1},
  nv0sbohs: {w:702,h:1660,tay:[5,684,82,98],g:[46,733],e:[271.8,166.8,320.7,164.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:299,hx:296,hr:[60,100],neck:254,waist:621,hy:173,male:1},
  nv0sbotn: {w:605,h:1665,tay:[0,688,82,98],g:[41,737],e:[265.8,167.8,314.7,165.6],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:293,hx:290,hr:[60,100],neck:255,waist:622,hy:174,male:1},
  nv0struc: {w:806,h:1689,tay:[0,708,104,98],g:[52,748],e:[331,169.5,379.5,168.5],es:0.93,ea:-0.02,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:330,hx:355,hr:[60,100],neck:256,waist:617,hy:176,male:1},
  nv1sda: {w:651,h:1619,tay:[62,765,86,96],g:[104,818],e:[281,194,337,169],es:1.48,ea:-0.42,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:384,hx:309,hr:[78,130],neck:281,waist:560,hy:176,male:0},
  nv1struc: {w:728,h:1680,tay:[78,670,84,88],g:[112,718],e:[311,203,367,179],es:1.47,ea:-0.4,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:410,hx:339,hr:[78,130],neck:290,waist:535,hy:185,male:0},
  nv0sloan: {w:901,h:1763,tay:[42,826,88,118],g:[80,886],e:[371,239,420,237],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:388,hx:396,hr:[60,100],neck:326,waist:655,hy:245,male:1},
  nv0sdien: {w:863,h:1696,tay:[22,796,82,110],g:[60,866],e:[299,193,348,191],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:325,hx:324,hr:[60,100],neck:280,waist:610,hy:199,male:1},
  nv1sdien: {w:768,h:1731,tay:[104,848,90,100],g:[143,908],e:[354,267,410,242],es:1.48,ea:-0.42,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:450,hx:382,hr:[78,130],neck:354,waist:650,hy:248,male:0},
  nv0snguyet: {w:914,h:1700,tay:[66,738,72,98],g:[118,783],e:[341,183,393,181],es:1.0,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:360,hx:367,hr:[60,100],neck:275,waist:610,hy:189,male:1},
  nv1snguyet: {w:988,h:1693,tay:[236,744,82,94],g:[268,792],e:[444,230,498,208],es:1.41,ea:-0.39,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:545,hx:471,hr:[78,130],neck:314,waist:590,hy:213,male:0},
  nv0slong: {w:764,h:1754,tay:[44,790,82,100],g:[80,846],e:[323,213,373,211],es:0.96,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:350,hx:348,hr:[60,100],neck:302,waist:680,hy:219,male:1},
  nv0sho: {w:889,h:1706,tay:[98,738,68,90],g:[130,783],e:[354,172,403,170],es:0.94,ea:-0.04,el:[-3.6,0,0,4.6],skin:[.5,.36,.3],cx:355,hx:378,hr:[60,100],neck:259,waist:610,hy:178,male:1},
  nv1sho: {w:994,h:1707,tay:[220,705,76,90],g:[256,755],e:[443,212,496,190],es:1.39,ea:-0.39,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:545,hx:470,hr:[78,130],neck:294,waist:570,hy:195,male:0},
  nv1slong: {w:506,h:1732,tay:[1,796,64,96],g:[30,860],e:[191,261,248,235],es:1.52,ea:-0.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:300,hx:220,hr:[78,130],neck:350,waist:635,hy:242,male:0},
  nv0slien: {w:898,h:1711,tay:[60,750,120,130],g:[127,823],e:[367.5,184.5,417.5,183.5],es:.95,ea:0,el:[-3.6,0,0,4.6],skin:[.5,.35,.285],cx:380,hx:393,hr:[60,100],neck:272,waist:610,hy:190,male:1},
  nv1slien: {w:994,h:1647,tay:[195,730,105,115],g:[240,793],e:[444,208,501,182],es:1.5,ea:-.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:535,hx:476,hr:[78,130],neck:295,waist:575,hy:190,male:0},
  nv0sda: {w:769,h:1724,tay:[25,800,100,105],g:[77,866],e:[312.5,193.5,361,191.5],es:.92,ea:-.03,el:[-3.6,0,0,4.6],skin:[.5,.36,.31],cx:330,hx:337,hr:[60,100],neck:280,waist:640,hy:200,male:1},
  nv1sloan: {w:1088,h:1762,tay:[235,810,115,115],g:[282,884],e:[498,290,554,264],es:1.5,ea:-.43,el:[-7.5,0,0,5.2],skin:[.92,.735,.675],cx:610,hx:530,hr:[78,130],neck:378,waist:690,hy:270,male:0},
};
const K = {
  vk0_0: {w:620,h:93,g:[65,47]},
  vk0_1: {w:620,h:78,g:[65,39]},
  vk0_2: {w:620,h:108,g:[65,57]},
  vk0_3: {w:612,h:80,g:[64,39]},
  vk0_4: {w:620,h:138,g:[65,92]},
  vk0_5: {w:620,h:97,g:[65,47]},
  vk0_6: {w:620,h:132,g:[65,84]},
  vk0_7: {w:620,h:156,g:[65,114]},
  vk0_8: {w:620,h:106,g:[65,51]},
  vk0_9: {w:620,h:82,g:[65,41]},
  vk0_10: {w:620,h:123,g:[65,62]},
  vk0_11: {w:620,h:138,g:[65,86]},
  vk1_0: {w:134,h:743,g:[106,372]},
  vk1_1: {w:99,h:507,g:[60,254]},
  vk1_2: {w:54,h:464,g:[41,232]},
  vk1_3: {w:76,h:496,g:[57,248]},
  vk1_4: {w:123,h:717,g:[48,358]},
  vk1_5: {w:127,h:749,g:[96,374]},
  vk1_6: {w:162,h:731,g:[128,366]},
  vk1_7: {w:168,h:706,g:[128,353]},
  vk1_8: {w:184,h:698,g:[137,349]},
  vk1_9: {w:171,h:734,g:[60,367]},
  vk1_10: {w:122,h:730,g:[102,365]},
  vk1_11: {w:112,h:676,g:[75,338]},
  vk2_0: {w:938,h:54,g:[394,30]},
  vk2_1: {w:722,h:90,g:[303,24],tua:[486,568,37]},
  vk2_2: {w:687,h:90,g:[289,23],tua:[430,616,39]},
  vk2_3: {w:641,h:56,g:[269,29],tua:[450,533,23]},
  vk2_4: {w:1011,h:74,g:[425,24],tua:[697,811,35]},
  vk2_5: {w:985,h:108,g:[414,64],tua:[686,881,29]},
  vk2_6: {w:1000,h:93,g:[420,44],tua:[676,872,35]},
  vk2_7: {w:1010,h:119,g:[424,45],tua:[667,908,56]},
  vk2_8: {w:976,h:77,g:[410,29],tua:[652,877,29]},
  vk2_9: {w:986,h:109,g:[414,25],tua:[644,886,44]},
  vk2_10: {w:1082,h:106,g:[454,52],tua:[706,953,37]},
  vk2_11: {w:972,h:81,g:[408,24],tua:[688,873,33]},
  vk3_0: {w:480,h:612,g:[240,526]},
  vk3_1: {w:480,h:318,g:[235,296]},
  vk3_2: {w:478,h:328,g:[234,310]},
  vk3_3: {w:480,h:301,g:[226,282]},
  vk3_4: {w:480,h:411,g:[240,260]},
  vk3_5: {w:480,h:397,g:[238,296]},
  vk3_6: {w:480,h:401,g:[242,263]},
  vk3_7: {w:480,h:516,g:[243,388]},
  vk3_8: {w:480,h:340,g:[230,311]},
  vk3_9: {w:480,h:431,g:[238,289]},
  vk3_10: {w:480,h:378,g:[240,240]},
  vk3_11: {w:480,h:308,g:[237,282]},
  nvk0w0: {w:865,h:93,g:[86,46],L:700,a:116,kr:12,gs:.2},
  nvk0w1: {w:84,h:909,doc:1,g:[71,454],L:1400,a:-90,kr:90,gs:2},
  nvk0w3: {w:551,h:320,doc:1,g:[276,301],L:225,a:118,kr:150,gs:2},
  nvk0w2: {w:1149,h:69,g:[483,34],L:1790,a:-90,dat:1,kr:14,gs:.8,tua:[893,722,60]},
  nvk1w0: {w:908,h:98,g:[91,49],L:800,a:112,kr:12,gs:.2},
  nvk1w1: {w:174,h:932,doc:1,g:[148,466],L:1500,a:-90,kr:120,gs:1},
  nvk1w2: {w:1152,h:77,g:[484,38],L:1760,a:-90,dat:1,kr:14,gs:.8,tua:[880,722,62]},
  nvk1w3: {w:304,h:672,doc:1,g:[152,591],L:330,a:100,kr:60,gs:1},
};
// Đội mũ, mang giày: xoá tóc cũ rồi đè đầu mới lên, cắt bàn chân cũ rồi lót giày dưới gấu áo. Trả về ảnh và hàng số đã dời xuống t điểm cho mũ cao.
const MAC = window.MAC, macA = (n, mu, gi) => [mu && MAC.dau[n] ? ['mu' + n[2] + '_' + mu, 'xoa' + n[2]] : [], gi && MAC.chan[n] ? ['gi' + n[2] + '_' + gi] : []].flat();
function mac(im, R, n, mu, gi) {
  const A = macA(n, mu, gi); if (!A.length) return [im, R]; const M = MAC.dau[n], m = mu && M && MAC.mu[n[2] + mu], t = m ? Math.max(0, Math.ceil(4 - M[2] - m[1] * M[0])) : 0;
  const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height + t; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, t);
  if (gi && MAC.chan[n]) { const [s, x, y, cat] = MAC.chan[n], g = MAC.gi[n[2] + gi]; c.save(); c.beginPath(); c.rect(0, 0, cv.width, R.h + t); c.clip(); c.setTransform(s, 0, 0, s, x, y + t); c.globalCompositeOperation = 'destination-out'; c.beginPath(); for (const p of cat) { c.moveTo(p[0], 500); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.lineTo(p[p.length - 2], 500); c.closePath(); } c.fill(); c.globalCompositeOperation = 'destination-over'; c.drawImage(V.get(A[A.length - 1]), g[0], g[1]); c.restore(); }
  if (m) { const x = MAC.xoa[n[2]]; c.setTransform(M[0], 0, 0, M[0], M[1], M[2] + t); c.globalCompositeOperation = 'destination-out'; c.drawImage(V.get(A[1]), x[0], x[1]); if (n[3] === 's' && n[4] === 'c') { c.fillRect(-900, -900, 2400, n[2] === '0' ? 1176 : 1236); if (n[2] === '1') c.fillRect(-900, 300, 1008, 150); } /* dáng theo cảnh giới có vương miện cao và chuỗi ngọc riêng: bỏ hết trước khi đội mũ */ c.globalCompositeOperation = 'source-over'; c.drawImage(V.get(A[0]), m[0], m[1]); }
  const q = { ...R, h: R.h + t, bh: R.bh || R.h, hy: (R.hy ?? R.neck * .62) + t, neck: R.neck + t, waist: R.waist + t, e: R.e.map((v, i) => i % 2 ? v + t : v) };
  if (R.tay) { q.tay = [R.tay[0], R.tay[1] + t, R.tay[2], R.tay[3]]; q.g = [R.g[0], R.g[1] + t]; } if (R.sw) q.sw = R.sw.map((v, i) => i % 2 ? v + t : v); if (R.ts) q.ts = [R.ts[0], R.ts[1] + t, R.ts[2], R.ts[3] + t];
  return [cv, q];
}
// Ghép vũ khí vào tay người mặc trang phục. B = hàng của ảnh người (g: tâm lòng bàn tay, tay: [x,y,w,h] miếng ngón tay nằm ngay dưới ảnh), K = hàng vũ khí
// K: w,h ảnh; doc: ảnh dựng đứng; g: chỗ cầm; L: chiều dài khi đặt; a: hướng mũi (độ, 0 = sang phải, 90 = xuống đất); dat: chuôi chạm đất; kr, gs, tua
function ghep(im, B, vk, K) {
  if (!K) { const cv = document.createElement('canvas'); cv.width = B.w; cv.height = B.h; cv.getContext('2d').drawImage(im, 0, 0); return { im: cv, q: { ...B, sw: [...B.g, B.g[0], B.g[1] + 1], kr: 0, gs: 2 } }; }
  const k = K.L / (K.doc ? K.h : K.w), a = K.a * Math.PI / 180, r = a + (K.doc ? Math.PI / 2 : 0), cs = Math.cos(r), sn = Math.sin(r), g = K.dat ? [(B.h - 14 - B.g[1]) / k, K.g[1]] : K.g;
  const at = (x, y) => { x = (x - g[0]) * k; y = (y - g[1]) * k; return [B.g[0] + x * cs - y * sn, B.g[1] + x * sn + y * cs]; };
  const P = [at(0, 0), at(K.w, 0), at(0, K.h), at(K.w, K.h)], X = P.map(p => p[0]), Y = P.map(p => p[1]);
  const l = Math.ceil(Math.max(0, 6 - Math.min(...X))), t = Math.ceil(Math.max(0, 6 - Math.min(...Y))), w = l + Math.ceil(Math.max(B.w, Math.max(...X) + 6)), h = t + B.h;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high';
  c.drawImage(im, 0, 0, B.w, B.h, l, t, B.w, B.h);
  c.save(); c.translate(l + B.g[0], t + B.g[1]); c.rotate(r); c.scale(k, k); c.drawImage(vk, -g[0], -g[1], K.w, K.h); c.restore();
  const [x, y, m, n] = B.tay; c.drawImage(im, 0, B.h, m, n, l + x, t + y, m, n);
  const e = K.doc ? [at(g[0], K.h), at(g[0], 0)] : [at(0, g[1]), at(K.w, g[1])];
  const q = { ...B, w, h, bh: B.bh || B.h, hy: B.hy + t, e: B.e.map((v, i) => v + (i % 2 ? t : l)), cx: B.cx + l, hx: B.hx + l, neck: B.neck + t, waist: B.waist + t, sw: [e[0][0] + l, e[0][1] + t, e[1][0] + l, e[1][1] + t], kr: K.kr, gs: K.gs };
  if (K.tua) { const [u, v] = [at(K.tua[0], g[1]), at(K.tua[1], g[1])]; q.ts = [u[0] + l, u[1] + t, K.tua[2], v[1] + t]; }
  return { im: cv, q };
}
// tên ảnh nv<người>s<trang phục>w<hệ> -> [ảnh người, ảnh vũ khí]; hệ chưa có vũ khí thì để tay không
// thêm k<kiểu>: cầm đúng món đang mặc (ảnh vk<hệ>_<kiểu>); CAM: người ấy cầm hệ ấy thế nào, R = bề ngang cho quạt
const CAM = [[{ L: 760, a: 116, kr: 12, gs: .2 }, { doc: 1, L: 1300, a: -90, kr: 90, gs: 2 }, { L: 1790, a: -90, dat: 1, kr: 14, gs: .8 }, { doc: 1, R: 430, a: 118, kr: 150, gs: 2 }], [{ L: 780, a: 112, kr: 12, gs: .2 }, { doc: 1, L: 1300, a: -90, kr: 120, gs: 1 }, { L: 1760, a: -90, dat: 1, kr: 14, gs: .8 }, { doc: 1, R: 380, a: 112, kr: 130, gs: 1 }]];
const vat = (b, k) => { const m = /^vk(\d)_/.exec(k); if (!m || !K[k]) return K[k]; const c = CAM[+b[2]][m[1]], q = K[k]; return { ...q, ...c, L: c.L || c.R * q.h / q.w }; };
// đuôi _<mũ>_<giày>: bộ của món đang đội và đang mang, trống thì giữ nguyên người
const mat = n => { const [b0, mu, gi] = n.split('_x'), m = /^nv(\d)s([a-z]+)(?:w(\d))?(?:k(\d+))?$/.exec(b0); if (!m) return mu || gi ? [b0, '', ...macA(b0, mu, gi)] : null; const b = `nv${m[1]}s${m[2]}`, k = m[4] ? `vk${m[3]}_${m[4]}` : `nvk${m[1]}w${m[3]}`; return B[b] && (!m[3] || K[k]) ? [b, m[3] ? k : '', ...macA(b, mu, gi)] : null; };
const DA = new Map();
const lay = n => { const m = mat(n); if (!m) return V.get(n); if (DA.has(n)) return DA.get(n); const A = m.map(k => k ? V.get(k) : 1); if (A.some(x => !x)) return null;
  const [, mu, gi] = n.split('_x'), R = B[m[0]], [a, q] = mac(A[0], R || C[m[0]], m[0], mu, gi), r = R ? ghep(a, q, m[1] && A[1], ANH.khac(m[0]) ? null : vat(m[0], m[1])) : { im: a, q }; C[n] = r.q; if (DA.size > 3) { const o = DA.keys().next().value; DA.delete(o); if (T0[o]) { gl?.deleteTexture(T0[o]); delete T0[o]; } } DA.set(n, r.im); return r.im; };
const cho = (n, f) => { const m = mat(n)?.filter(Boolean) || [n], k = i => i < m.length ? V.when(m[i], () => k(i + 1)) : f(lay(n)); k(0); };
/*HET GHEP*/
// ảnh theo hệ vũ khí: nv0w2 = Hàn Lập cầm thương (0 kiếm, 1 cung, 2 thương, 3 quạt). Thêm ảnh thì thêm một hàng trong C là tự dùng
const name = (i, r, s) => { if (s !== undefined) return name0(i, r, s); const n = name0(i, r, V.lead?.skin || V.lead?.ao); if (ANH.khac(mat(n)?.[0] || n)) return n; const u = V.lead?.skin ? '' : V.lead?.mu || '', g = V.lead?.skin || !MAC.chan[n.slice(0, n.search(/w|$/))] ? '' : V.lead?.giay || ''; const h = k => V.hong(k + i + '_' + (k === 'mu' ? u : g)), U = u && !h('mu') && !V.hong('xoa' + i) ? u : '', G = g && !h('gi') ? g : ''; return U || G ? `${n}_x${U}_x${G}` : n; }; // hình nào hỏng thì bỏ riêng hình đó, người vẫn hiện
const name0 = (i, r, s) => { const w = V.lead?.path ?? -1, v = V.lead?.vk ?? -1; for (const k of [...(s ? [...(v < 0 ? [] : [`nv${i}s${s}w${w}k${v}`]), `nv${i}s${s}w${w}`, `nv${i}s${s}`] : []), `nv${i}w${w}r${r + 1}`, `nv${i}w${w}`, `nv${i}r${r + 1}`]) if ((C[k] || mat(k)) && !(mat(k)?.filter(Boolean) || [k]).some(V.hong)) return k; return 'nv' + i; };
const DEN = [.35, .35, .35, .5, .62, .74], rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const FS=`precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 Z,hr;uniform vec4 el;uniform vec3 skin;uniform float es,ea,hx,kr,gs;uniform vec4 ts;uniform vec4 E,W;uniform float t,cx,neck,waist,male,bl,hit,pw,den;uniform vec3 c1,c2;
float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
vec4 at(vec2 p){vec2 u=p/Z;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return texture2D(T,u);}
vec2 warp(vec2 p){
 vec2 p0=p;float keep0=smoothstep(16.+kr,80.+kr,seg(p,W.xy,W.zw));
 float br=sin(t*(male>.5?1.9:1.6));
 float up=smoothstep(waist+60.,neck+60.,p.y);
 p.y+=br*4.5*up; p.x-=(p.x-cx)*.012*br*smoothstep(waist,waist-200.,p.y)*smoothstep(neck,neck+90.,p.y);
 float hw=smoothstep(neck+45.,neck-25.,p.y),a=(male>.5?.014*sin(t*.8):.04*sin(t*.9)+.012)*hw;
 vec2 q=p-vec2(hx,neck);p=vec2(hx,neck)+vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a));
 float side=smoothstep(55.,230.,abs(p.x-cx)),keep=smoothstep(22.+kr,95.+kr,seg(p,W.xy,W.zw)),foot=smoothstep(Z.y*.985,Z.y*.85,p.y);
 float amp=(male>.5?13.:8.)*(1.+hit*1.2),k=t*(male>.5?2.6:1.7);
 float cloth=side*keep*foot*smoothstep(neck-60.,waist+100.,p.y);
 p.x+=amp*cloth*(sin(k-p.y*.011)+.45*sin(k*1.7-p.y*.021));
 p.y+=amp*.35*cloth*sin(k*1.2-p.x*.02);
 float hair=smoothstep(hr.x,hr.y,abs(p.x-hx))*smoothstep(neck-120.,neck,p.y)*(1.-smoothstep(neck+40.,neck+240.,p.y));
 p.x+=hair*amp*.7*sin(k*1.1-p.y*.02);
 float hem=smoothstep(waist+250.,Z.y*.9,p.y)*foot*keep*(1.-male);
 p.x+=hem*7.*sin(t*1.5-p.y*.006);
 // vũ khí cứng tuyệt đối: trả điểm gần vũ khí về chỗ cũ
 p=mix(p0,p,keep0);
 // tua vũ khí: ts = [x tâm, y buộc, nửa bề rộng, y đuôi]; càng xa cán và càng gần đuôi càng bay
 if(ts.z>0.){float u=smoothstep(ts.y,ts.w,p0.y)*(1.-smoothstep(ts.w,ts.w+50.,p0.y))*smoothstep(13.,45.,abs(p0.x-ts.x))*smoothstep(ts.z+45.,ts.z,abs(p0.x-ts.x));
  float m=max(0.,abs(p0.x-ts.x)-22.);p.x+=clamp(u*amp*1.4*(sin(k*1.1-p0.y*.016)+.4*sin(k*1.9-p0.y*.03)),-m,m);p.y+=u*amp*.4*sin(k*1.3+p0.x*.03);}
 return p;}
void main(){
 vec2 o=v,p=warp(v);
 vec4 c=at(p);mat2 ro=mat2(cos(ea),sin(ea),-sin(ea),cos(ea));
 // chớp mắt: phủ mí màu da rồi kẻ hàng mi
 for(int i=0;i<2;i++){vec2 d=((p-(i==0?E.xy:E.zw))*ro)/es;float top=el.x+d.x*d.x*.03,bot=mix(top,el.w-d.x*d.x*.03,bl),w=smoothstep(14.5,8.5,abs(d.x))*smoothstep(.02,.15,bl);
  float lid=w*smoothstep(top-1.6,top+2.6,d.y)*smoothstep(bot+.7,bot-.5,d.y);
  c.rgb=mix(c.rgb,skin*(.86+.16*clamp((d.y-top)/max(bot-top,.5),0.,1.)),lid);
  c.rgb=mix(c.rgb,vec3(.09,.05,.05),w*smoothstep(1.5,.4,abs(d.y-bot))*.85);}
 // ánh sáng chạy dọc kiếm
 float sd=seg(p,W.xy,W.zw),L=length(W.zw-W.xy),al=dot(p-W.xy,W.zw-W.xy)/L/L;
 float g=smoothstep(gs,gs+.1,al)*smoothstep(26.,0.,sd)*male;
 float run=pow(max(0.,1.-abs(al-mix(gs-.1,1.4,fract(t*.35)))*7.),2.)+hit;
 c.rgb+=vec3(.45,1.,.6)*g*(.18+.12*sin(t*3.)+run*.8)*c.a*min(pw+.25,1.2);
 // hào quang quanh thân
 float ga=0.;for(int i=0;i<12;i++){float a=float(i)*.5236;float r=20.+30.*fract(float(i)*.618);ga+=at(p+vec2(cos(a),sin(a))*r+vec2(0.,male*r*.8)).a;}
 ga/=12.;float n=ns(vec2(o.x*.018,o.y*.012+t*(male>.5?2.4:.6)))*.65+ns(vec2(o.x*.05,o.y*.03+t*3.*male))*.35;
 vec3 ac=mix(c1,c2,n);
 float A=pw*ga*(male>.5?smoothstep(.28,.8,n)*(.85+hit):.34+.1*sin(t*1.3)+hit*.4)*(1.-c.a);
 gl_FragColor=vec4(c.rgb+ac*A,c.a+min(A,1.)*den);}`;
const VS='attribute vec2 a;varying vec2 v;uniform vec4 R;void main(){v=R.xy+R.zw*vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}';
let gc = null, fc = null, fx = null, gl = null, U = {}, dead = false, nb = 2, hit = 0, bits = [], T0 = {};
function init(host) {
  gc = document.createElement('canvas'); gc.id = 'dan'; gc.hidden = true; fc = document.createElement('canvas'); fc.id = 'dan2'; host.querySelector('#cv').after(gc, fc); fx = fc.getContext('2d'); gl = gc.getContext('webgl', { alpha: true, premultipliedAlpha: true }); if (!gl) return dead = true;
  // iPhone hay thu lại mặt vẽ này khi khóa máy hoặc chuyển app: tạm đứng hình, máy trả lại thì dựng lại cho người cử động tiếp
  gc.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; gc.hidden = true; });
  gc.addEventListener('webglcontextrestored', () => { T0 = {}; U = {}; dead = false; gc.width = gc.height = 1; dung(); });
  dung();
}
function dung() {
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) return dead = true; gl.attachShader(pr, h); }
  gl.linkProgram(pr); gl.useProgram(pr); for (const k of ['T', 'Z', 'hr', 'el', 'skin', 'hx', 'es', 'ea', 'kr', 'gs', 'ts', 'E', 'W', 't', 'cx', 'neck', 'waist', 'male', 'bl', 'hit', 'R', 'pw', 'den', 'c1', 'c2']) U[k] = gl.getUniformLocation(pr, k);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
const tex = (i, im) => { if (T0[i]) return T0[i]; const x = T0[i] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return x; };
const hide = () => { if (fc && !fc.hidden) fc.hidden = gc.hidden = true; };
/* vào trận thì hai mặt vẽ của Sảnh và các bộ đồ đã ghép của người khác nhả bộ nhớ, về Sảnh show() tự dựng lại */
const nghi = giu => { hide(); for (const e of [fc, gc]) if (e) e.width = e.height = 1; for (const n of [...DA.keys()]) if (n !== giu) { DA.delete(n); if (T0[n]) { gl?.deleteTexture(T0[n]); delete T0[n]; } } };
/* vẽ một khung hình ở Sảnh. Trả về false khi ảnh chưa tải xong. o: {hero, r, q, t, dt, calm, burst, W, H, D, foot, top} */
let truoc = '';
function show(c, o) {
  const i = o.hero; let n = name(i, o.r), im = lay(n); if (im) truoc = n; else if (truoc[2] === n[2] && DA.has(truoc)) { n = truoc; im = DA.get(n); } const q = C[n]; if (!im) return false; // đang tải món mới thì giữ hình cũ, không chớp trống
  if (!gc && !dead) init(document.querySelector('#stage'));
  const { W, H, D, t } = o, s = Math.min((o.foot - o.top) / (q.bh || q.h), W * .97 / q.w), ox = Math.max((W - q.w * s) < 12 ? (W - q.w * s) / 2 : 6, Math.min(W / 2 - q.cx * s, W - 6 - q.w * s)), oy = o.foot - q.h * s, x = ox + q.cx * s, w = Math.min(W, q.h * s * .98), her = i;
  const z = { w, m: oy + q.h * s * .42, h: oy + (q.hy ?? q.neck * .62) * s, d: oy + q.waist * s, s: 1, top: oy }; hit = Math.max(0, hit - o.dt * 1.3);
  V.aura.back(c, x, o.foot - 6, 0, o.r, o.q, t, o.burst, her, z); c.drawImage(o.shade, x - w * .3, o.foot - 6 - w * .07, w * .6, w * .14);
  if (V.lead.skin) V.fx.wear(c, V.lead.skin, x, o.foot, (q.bh || q.h) * s, o.calm ? 1 : t, false);
  if (dead) c.drawImage(im, ox, oy, q.w * s, q.h * s);
  const N = Math.round(W * D), M = Math.round(H * D), F = Math.min(2, D); fc.hidden = false; if (fc.width !== Math.round(W * F) || fc.height !== Math.round(H * F)) { fc.width = Math.round(W * F); fc.height = Math.round(H * F); } fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, fc.width, fc.height); fx.scale(F, F);
  if (!dead) {
    // khung vẽ chỉ ôm thân người, chừa lề cho vạt áo bay: bớt phần trong suốt phải trộn, hình y hệt
    const bx = Math.max(0, Math.floor(ox - 34)), by = Math.max(0, Math.floor(oy - 50)), bw = Math.min(W, Math.ceil(ox + q.w * s + 34)) - bx, bh = Math.min(H, Math.ceil(o.foot + 40)) - by, gw = Math.round(bw * D), gh = Math.round(bh * D);
    gc.hidden = false; if (gc.width !== gw || gc.height !== gh) { gc.width = gw; gc.height = gh; gl.viewport(0, 0, gw, gh); } { const k = `left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;right:auto;bottom:auto`; if (gc.k9 !== k) { gc.k9 = k; gc.style.cssText = k; } }
    let bl = 0; if (!o.calm && !ANH.khac(mat(n)?.[0] || n)) { const u = t - nb; if (u > 1 || u < -6) nb = t + 1.5; else if (u > 0) { bl = u < .09 ? u / .09 : u < .15 ? 1 : u < .32 ? 1 - (u - .15) / .17 : 0; if (u > .32) nb = t + (Math.random() < .2 ? .12 : 2 + Math.random() * 2.6); } }
    const e = Math.max(0, o.r) + (her ? 5 : 0), [a, b] = V.aura.AU[e]; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); try { tex(n, im); } catch { dead = true; gc.hidden = true; return show(c, o); } gl.bindTexture(gl.TEXTURE_2D, T0[n]);
    gl.uniform4f(U.R, (bx - ox) / s, (by - oy) / s, bw / s, bh / s); gl.uniform2f(U.Z, q.w, q.h); gl.uniform2f(U.hr, ...q.hr); gl.uniform4f(U.el, ...q.el); gl.uniform3f(U.skin, ...q.skin); gl.uniform4f(U.E, ...q.e); gl.uniform4f(U.W, ...q.sw); gl.uniform1f(U.gs, q.gs ?? .25); gl.uniform4f(U.ts, ...(q.ts || [0, 0, 0, 0])); for (const k of ['cx', 'hx', 'es', 'ea', 'kr', 'neck', 'waist', 'male']) gl.uniform1f(U[k], q[k]);
    gl.uniform1f(U.t, o.calm ? 0 : t % 600); gl.uniform1f(U.pw, o.r < 0 ? 0 : V.aura.PW[o.r] * .58 * (.8 + .2 * o.q)); gl.uniform1f(U.den, DEN[o.r + 1]); gl.uniform3f(U.c1, ...rgb(a)); gl.uniform3f(U.c2, ...rgb(b)); gl.uniform1f(U.bl, bl); gl.uniform1f(U.hit, Math.max(hit, o.burst)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  V.aura.front(fx, x, o.foot - 6, 0, o.r, o.q, t, o.burst, her, z);
  if (V.lead.skin) V.fx.wear(fx, V.lead.skin, x, o.foot, (q.bh || q.h) * s, o.calm ? 1 : t, true);
  if (bits.length) { const g = V.aura.mote(Math.max(0, o.r) + (her ? 5 : 0)); c = fx; c.save(); c.globalCompositeOperation = 'lighter'; bits = bits.filter(p => { p.a += o.dt; if (p.a > 1.4) return false; c.globalAlpha = Math.min(1, (1.4 - p.a) * 2); const k = p.s * 3; c.drawImage(g, x + p.x * p.a - k / 2, z.d + p.y * p.a + 60 * p.a * p.a - k / 2, k, k); return true; }); c.restore(); }
  V.lead.box = [ox, oy, q.w * s, q.h * s]; return true;
}
/* chạm vào người: bùng khí. voice là chỗ gắn lời thoại sau này: V.lead.voice = hero => {...} */
const tap = hero => { hit = 1; for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 190; bits.push({ x: Math.cos(a) * s, y: Math.sin(a) * s - 40, s: 2 + Math.random() * 4, a: 0 }); } V.lead.voice?.(hero); };
const has = (i, k) => !!(k && (B[`nv${i}s${k}`] || Object.keys(C).some(n => n.startsWith(`nv${i}s${k}`))));
const small = (i, r = -1) => { const n = name(i, r), im = lay(n); return im && { im, q: C[n] }; };
const full = (cv, i, r = -1, sk, n = name(i, r, sk)) => cho(n, im => { const q = C[n], S = q.h * 1.04, N = +cv.dataset.n || 440; cv.width = cv.height = N; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; const k = N / S; c.drawImage(im, N / 2 - q.cx * k, 8, q.w * k, q.h * k); });
const face = (cv, i, r = -1, n = name(i, r)) => cho(n, im => { const q = C[n], s = 200, y = (q.e[1] + q.e[3]) / 2; cv.width = cv.height = 150; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(im, (q.e[0] + q.e[2] + q.hx * 2) / 4 - s / 2, y - s * .5, s, s, 0, 0, 150, 150); });
/* ảnh tĩnh theo hệ vũ khí cho bảng chọn; hệ chưa có ảnh riêng thì đặt vũ khí cạnh người (arm) */
const still = (cv, i, w, arm) => { const own = C[`nv${i}w${w}`], n = own ? `nv${i}w${w}` : 'nv' + i; V.when(n, im => { const q = C[n], W = +cv.dataset.w || 270, H = 600, z = +cv.dataset.z || 1, body = q.bh || q.h, k = 505 / body; cv.width = W * z; cv.height = H * z; const c = cv.getContext('2d'); c.scale(z, z); c.imageSmoothingQuality = 'high'; const mid = own ? q.w / 2 : q.cx; c.drawImage(im, W / 2 - mid * k, H - 8 - q.h * k, q.w * k, q.h * k); if (!own && w !== (i ? 3 : 0)) { c.translate((W - 270) / 2, 0); arm(c); } }); };
V.lead = { files: n => mat(n)?.filter(Boolean) || [n], has, still, path: -1, skin: '', ao: '', mu: '', giay: '', vk: -1, now: name, small, face, full, show, hide, nghi, lam: () => { for (const n of [...DA.keys()]) { DA.delete(n); if (T0[n]) { gl?.deleteTexture(T0[n]); delete T0[n]; } } }, // ghép lại người từ đầu
  tap, voice: null, box: null };
}

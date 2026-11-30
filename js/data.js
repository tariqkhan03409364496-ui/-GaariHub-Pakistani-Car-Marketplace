// Listings data (cities, colours, sample vehicles)
var CITIES=["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Peshawar","Multan","Quetta"];
var COLS=["#cfe8dc","#fbe3b0","#d6e2f5","#f3d0d6","#e0d6f3","#d4eef0"];
var D=[
[1,"car","Toyota","Corolla Altis 1.6",2021,"Lahore",6350000,35000,"Petrol","Automatic"],
[2,"car","Suzuki","Alto VXR",2022,"Karachi",2750000,18000,"Petrol","Manual"],
[3,"car","Honda","Civic Oriel",2019,"Islamabad",5400000,52000,"Petrol","Automatic"],
[4,"car","Suzuki","Cultus VXL",2020,"Rawalpindi",3150000,41000,"Petrol","Manual"],
[5,"car","Toyota","Yaris ATIV X",2022,"Karachi",4650000,22000,"Petrol","Automatic"],
[6,"car","Kia","Sportage Alpha",2022,"Lahore",8900000,27000,"Petrol","Automatic"],
[7,"car","Hyundai","Tucson AWD",2021,"Islamabad",9200000,39000,"Petrol","Automatic"],
[8,"car","Toyota","Vitz",2013,"Faisalabad",1850000,88000,"Petrol","Automatic"],
[9,"car","Honda","City Aspire",2017,"Multan",3050000,76000,"Petrol","Manual"],
[10,"bike","Honda","CD 70",2023,"Lahore",165000,9000,"Petrol","Manual"],
[11,"bike","Yamaha","YBR 125G",2022,"Karachi",420000,14000,"Petrol","Manual"],
[12,"bike","Honda","CG 125",2021,"Peshawar",290000,21000,"Petrol","Manual"]
].map(function(a,i){return{id:a[0],type:a[1],make:a[2],model:a[3],year:a[4],city:a[5],price:a[6],km:a[7],fuel:a[8],trans:a[9],phone:"0300-555"+(1000+i*37),col:COLS[i%6],seller:"Verified seller"}});

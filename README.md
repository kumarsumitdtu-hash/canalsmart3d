# CanalSmart 3D

Web app jo canal section design karta hai, use 3D me dikhata hai, aur silting ka asar simulate karta hai.
Theory: S.K. Garg, *Irrigation Engineering and Hydraulic Structures* (Ch 4 aur 5). Automatic code checks: IS 7112:2002 aur IS 10430:2000, clause number ke saath.

## Kya kya hai (6 tabs)

1. **Design**: user apni values bharta hai, phir **Design this canal** dabata hai. Form sirf wahi poochta hai jo us canal ke liye chahiye:
   - Unlined: Q, aur silt size mm me (Lacey), ya bed slope aur critical velocity ratio m (Kennedy), ya B/D ratio aur m (Kennedy).
   - Lined: Q, bed slope, lining material, lining ke peeche ki mitti. Trapezoidal ya triangular.
   - Rectangular (RCC): Q, bed slope, width B.
   - Cutting ya filling (unlined aur lined me).
   - **Side slope**: user khud value bharta hai. Code ki range form me nahi dikhti. IS code check use mitti aur cutting/filling ki range se milata hai: zyada khadi ho to FAIL, zyada flat ho to CHECK. Unlined: IS 7112 cl 4.2.1 aur IS 4701 cl 5.1.3.1. Lined: IS 10430 Table 2.
   - **Lining thickness**: user khud mm me bharta hai, IS code check use code ki range se milata hai (concrete me Q aur depth dono dekhe jate hain, jo row moti ho wahi lagti hai). Concrete IS 3873 Table 1, tile IS 3872 cl 7.1, stone IS 4515 Table 1.
   - n, B/D ratio aur freeboard me aam values pehle se bhari hain, badal sakte ho.
   - IS code check chuni hui canal ka hi dikhta hai, inputs ke saamne. Unlined: IS 7112, IS 4701. Lined: IS 10430 aur lining ka code.
   - Koi value khaali ho to app uska naam batata hai, khud se nahi maanta.
   - Silt size design me nahi poochte, kyunki usse section nahi badalta. Woh 3D design me hai, lined canal ko chhod kar (Lacey me user ki silt size se aata hai).
   - **Silt type** (Kennedy): user m bharta hai, check Garg Table 4.2 se silt ka naam batata hai. 0.7 se 1.3 (Garg ki recommended values) PASS, bahar CHECK.
   - **Silt type** (Lacey): check batata hai ki size kis material ka hai (Garg Table 4.6). Silt, sand ya bajri PASS, gravel ya 0.05 mm se baareek CHECK, boulders FAIL. Yeh hadd kisi IS code me nahi hai: Garg art. 4.7.4.2 ki shart (loose alluvium) se app ne li hai.
   Result: dimension wala section jisme paani ko kheench ke kisi bhi depth pe discharge dekh sakte ho, step-by-step solution, IS code check (PASS / FAIL / CHECK), CSV download.
   **Ex 4.6 / 4.7 / 4.9** button se Garg ka example load hota hai aur book ka answer saath me dikhta hai.
   Input se design ka code: `designer.py`.
2. **3D design**: aapki design ki hui canal 3D me: wahi type, size, discharge, lining material (concrete, brick, stone) aur cutting ya filling. Canal ke saath hi controls. Chhode gaye paani aur roughness ke controls se paani ka level,
   capacity, velocity aur freeboard turant badalte hain, page reload nahi hota.
   - **Roughness n, with grass and weeds** (unlined): box ke upar IS 7112 ki range dikhti hai (normal values, 0.018 se 0.080), user apna n bharta hai. Sirf isi range ki value (ya design ka apna n) maani jaati hai; bahar ki value par app mana karta hai aur pehle wala n chalta rehta hai. Uske baad app batata hai ki IS 7112 Annex D, Table 3 ki normal value ke hisab se sabse paas kaunsi haalat hai (saaf se ghane weeds tak). Lined aur RCC me yeh box nahi hai, kyunki IS 10430 weeds ka alag n nahi deta.
   - **Paani zyada chhodo to** upar ka message, rang aur water level ki patti badalti hai: design level tak hara, freeboard use hone par peela, aadhe se kam freeboard bachne par narangi, bank ke upar laal. Slider bank bharne se thoda aage tak jaata hai.
   - **Drop a float**: 10 m ka float test. Float girta hai, dubki leta hai, phir paani ke saath behta hai. Mean velocity = 0.85 x surface velocity.
   - **Velocity** tick karo to cut section pe velocity ka rang dikhta hai. **Underwater** view me silt ke daane dikhte hain.
   - Kisi bhi hisse pe tap karo to paani ki gehrai, silt ki motai ya level dikhega.
   - **Pull the grips**: cut section pe gol handle hai, usse paani ka level badalta hai. Silt ka slider aur grip abhi chhupa hua hai (`static/live.html` me ek CSS line).
   - Paani pe tap karo to patthar girne jaisi lehrein failti hain.
   - 6 camera views: Overview, Section, On the bank, From above, Ride the flow, Underwater.
   - Ghaas hawa me hilti hai, patte paani ke saath behte hain.
   - Report ke liye axes wale figures ka toggle neeche hai.
3. **Compare canal types**: ek silt slider se charon sections ek hi scale pe bharte hain, saath me capacity loss graph.
4. **What if scenario**: canal banne ke baad halat badle to kya hoga? Scenario Design tab me chuni hui canal ke type se aate hain (design karne se pehle us type ki sample canal dikhti hai):
   - Unlined: silt jamna, weeds, zyada paani, kam discharge.
   - Lined aur RCC: silt jamna, zyada paani, kam discharge, purani lining. (Lined me weeds nahi, kyunki IS 10430 uska n nahi deta.)
   - Har scenario me: description, kyun hota hai (har reason ke saath IS clause ya Garg ka page), user ki values, result, pehle aur baad ka section, graph, step-by-step solution.
   - Silting rate, purani lining ka n, aur safai ki limit user ki apni values hain, kisi IS code se nahi.
   Texts aur calculation: `whatif.py`.
5. **Cost estimate**: canal banane ka kharcha. App section se khudai, bharai aur lining (ya RCC) ki matra (m³) nikaalti hai, user length, ground level aur apne rates (state ke Schedule of Rates se) daalta hai. Usi discharge ki unlined aur lined canal se tulna, graph aur step-by-step. Lining ke neeche ki layer (cm) aur baaki lining items (Rs per m²) alag se daal sakte hain. Zameen, pul, fall, regulator, lead aur lift shamil nahi. Calculation: `cost.py`.
6. **About**: methods aur limitations.

## Apne laptop pe kaise chalayein

Python 3.10 ya usse naya chahiye.

```bash
cd canalsmart3d
python -m venv venv
# Windows: venv\Scripts\activate     Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
streamlit run app.py
```

Browser me `http://localhost:8501` khulega.

## Realistic 3D kaise bana hai

- `static/canal3d.bundle.js` me Three.js aur hamara renderer ek file me hai. App chalane ke liye Node.js ki zaroorat nahi.
- Source: `static/canal3d.src.js` (3D), `nature.js` (aasman, ped, ghaas), `film.js` (parchhai aur aakhri rang), `panel.js` (controls), `handles.js` (paani aur silt ke grips), `hydro.js` (hydraulics), `live.html` (page).
- Design tab ka section: `static/section.src.js` aur `section.html`.
  Inme se koi `.js` file badalne ke baad `npm install` aur `npm run build` chalao.
- `hydro.js` wahi Manning model hai jo `hydraulics.py` me hai. `tests/test_live_model.py` dono ke answers milata hai (Node.js chahiye).
- Ghaas, mitti, concrete, brick, stone aur road ki photos [Poly Haven](https://polyhaven.com) se hain (CC0, free), `static/textures/` me. Photo load na ho to code se bana texture dikhta hai.
- Aasman (`sky.webp`), ped (`trees.webp`) aur ghaas (`tufts.webp`) bhi Poly Haven ki CC0 photo aur 3D scans se bane hain. Ped scan ki 8 taraf se aur upar se li hui tasveerein hain (`static/nature.js`).
- Photos ke liye `.streamlit/config.toml` me `enableStaticServing = true` zaroori hai. Silt aur paani ki lehrein code se bante hain.
- Geometry Python (`viz_three.py`) hydraulic design se banata hai, isliye 3D hamesha design ke exact section se match karta hai.
- Browser me WebGL chahiye (Chrome, Edge, Firefox sab me hota hai).

## Colours aur animations

- Saare colours `palette.py` me hain (deep water, water, silt, field, concrete, alert). Wahi colours `static/live.html` aur
  `.streamlit/config.toml` me bhi hain, to badalna ho to teeno me badlo.
- `anim.py`: header (SVG + CSS).
- **Framer Motion** (`framer-motion` package ka JavaScript API, kyunki app React me nahi hai): numbers, buttons, camera, grips, aur design badalne pe section ka purani shape se nayi me badalna.
- Computer me "reduce motion" on ho to animations band rehti hain.

## 3D animation ki physics (`static/physics.js`)

| Kya hilta hai | Kaunsa niyam | Test me kya check hota hai |
| --- | --- | --- |
| Gate badalne pe paani ki lehar | Saint-Venant equations (finite volume, HLL), 30x tez dikhayi | Normal depth pe rukti hai, volume conserve, speed = V + sqrt(gD) |
| Paani ki velocity | Log law, u = (u*/k) ln(d/z0), mean = Manning V | Mean = V, surface coefficient 0.75 se 0.92 ke beech |
| Silt ke daane | Fall velocity + turbulent mixing (random walk) | Rouse profile |
| Lehrein | Gravity-capillary dispersion relation | Formula seedha use hota hai |
| Lehron ki dhalaan | Cox-Munk slope variance, hawa 0 m/s maani hai | Dhalaan ka variance formula jitna |
| Paani ka rang aur saaf-pan | Paani aur silt light ko sokhte aur bikherte hain (Pope-Fry, Babin, Kirk); silt load 28 se 500 g/m³ maana hai | Silt badhne pe kam dikhta hai, rang bhoora hota hai |
| Paani me parchhai | Fresnel (n = 1.333); neeche ki zameen Snell ke mudi kiran se | Formula seedha use hota hai |
| Paani ki satah ke nishaan | Har jagah apni surface velocity se chalte hain (log law): beech me tez, kinaare dheere | Velocity field upar test hoti hai |
| Patthar ki lehrein | Cauchy-Poisson deep-water waves, wavenumber = g t²/4r² | Formula seedha use hota hai |
| Design tab ka paani | Wave equation, speed = sqrt(gA/T) | Formula seedha use hota hai |
| Float | Weight, buoyancy, drag, added mass | Aadha dooba tairta hai, surface speed pakadta hai |

Limits: gate wave 1D hai, daane asli size se bade dikhaye hain, aur silt ke daane jamne se bed khud nahi badalta. Paani ke rang ka silt load maana hua hai, naapa hua nahi. Ped, khet aur mausam sirf nazaara hain, design se nahi aate.

## IS code checks (`iscodes.py`)

| Kya check hota hai | Unlined: IS 7112:2002 | Lined: IS 10430:2000 |
| --- | --- | --- |
| Freeboard | cl 4.3: 10 cumecs se kam 0.50 m, zyada 0.75 m | cl 8.2: 0.30 / 0.50 / 0.60 / 0.75 m, discharge ke hisaab se |
| Side slope | cl 4.2.1: cutting 1:1 se 1.5:1, filling 1.5:1 | cl 8.1.1, Table 2: mitti ke hisaab se |
| Velocity | - | cl 8.8.5: concrete 2.7, brick/tile 1.8, stone pitched 1.5 m/s |
| Silting | - | cl 8.8.4: critical velocity ratio 1 se zyada |
| Roughness n | Annex D, Table 3 note 1: 0.020 / 0.0225 | cl 4.1.2.1, Table 1: lining ke hisaab se |
| Lacey P, R, S | Annex A, eqs 3 to 5 | - |
| Regime equations (All India, Punjab, U.P., Bengal) | Annex B, Table 2: design ke saath comparison | - |
| Section shape | - | cl 8.8.1 |
| Side slope, mitti ke hisab se | IS 4701 cl 5.1.3.1 | cl 8.1.1, Table 2 |
| Lining thickness | - | IS 3873 Table 1, IS 3872 cl 7.1, IS 4515 Table 1 |
| Drawing me dikhana hai | cl 4.4, 4.6, 4.7, 4.10.1: bank width, berm, dowel, cover | cl 8.3, 8.4, 8.5: berm, bank width, coping |

IS 4839:1992 (desilting kab) ka note What if scenario tab me hai.
Lining economics (B/C ratio, Garg art 5.3) future scope me hai: app me tab nahi hai, formula `hydraulics.py` me aur uska test rakha hua hai.
Garg ke examples side slope 0.5:1 lete hain, jo CHECK aata hai: IS 7112 A-1.3 ke hisaab se 0.5:1 regime me aane ke baad ki slope hai, khudai cl 4.2.1 ke hisaab se 1:1 ya usse flat karni hai.

## Tests (book ke solved examples)

```bash
pytest -q tests
```

| Test | Garg example | Kya check hota hai |
| --- | --- | --- |
| Kennedy, slope known | Ex 4.6 | D = 2.7 m, V0 = 1.147 m/s |
| Kennedy, B/D known | Ex 4.7 | D = 3.34 m, B = 8.35 m, S = 1 in 3700 |
| Lacey | Ex 4.9 | V = 0.869 m/s, P = 33.56 m, S = 1 in 5420 |
| Unlined capacity | Ex 5.2 | A = 2.62 m2, Q = 1.715 cumecs |
| Lined depth | Ex 5.2 | y = 0.67 m |
| Lining B/C ratio | Ex 5.1 | Benefits Rs 22,400, costs Rs 16,650, B/C = 1.35 |
| Lined section formulas | Art 5.5 / IS 10430 | A = D^2(theta + cot theta), P = 2D(theta + cot theta) |

**Book me mili arithmetic galtiyan (report me likhna, examiner ko pasand aata hai):**
- Ex 4.6: last step me (b + 2.8/2) likha hai, jabki D = 2.7 hai. Sahi bed width 14.86 m hai, 14.14 m nahi.
- Ex 4.9: A = 50/0.869 ko 56.3 m2 likha hai (sahi 57.5 m2). Aur (19.3 - 15.6)/2 = 1.85 m hota hai, book me 1.65 m
  likha hai. Exact answer: D = 1.90 m, B = 29.34 m.
- Ex 4.8 Garrett's diagram (chart reading) se hai, isliye uska exact match nahi aata; test me shamil nahi.

## Free me online kaise daalein (Streamlit Community Cloud)

1. Ye folder ek GitHub repository me upload karo.
2. share.streamlit.io pe GitHub se login karo, "New app" dabao, repo chuno, main file `app.py`.
3. Deploy. 2 se 3 minute me public link mil jaayega.

## Limitations (viva me khud batana)

- 1D uniform flow (Manning/Kutter). 3D sirf visualisation hai, CFD nahi.
- Poori canal ka ek hi section aur bed slope maana hai, isliye bed ke dips/falls aur gate se ruka paani nahi dikhta. Karmanasa Canal (UP) ke HEC-RAS study mein dip par velocity lagbhag 0.7 se 1.85 m/s ho jaati hai (Kumari et al. 2025, Fig. 9, p. 9).
- Silt layer poore bed pe barabar maana gaya hai.
- Silting ke baad capacity Manning se nikali hai, n ko design se calibrate karke.
- IS code check sirf cross-section ka hai. Structures, bank stability, under-drainage aur lining ki motai shamil nahi.
- Rectangular section IS 10430 me nahi hai; uski deewar ka structural design alag se karna hoga.
- Rouse number ke liye fall velocity: Ferguson and Church (2004).

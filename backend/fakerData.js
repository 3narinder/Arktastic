const faker = require("faker");
const Product = require("./models/productModel");
// const Merchant = require("./models/merchantModel");
const Brand = require("./models/brandModel");
const { generateGenericTags } = require("./utils/tags");
const mongoose = require("mongoose");

exports.calledBySchedular = async (req, res) => {
  console.log("Started product update operation.");

  await createFakeProducts();

  return res.status(200).send("Done");
};

const createFakeProducts = async () => {
  try {
    let products = [];

    // const merchantDB = await Merchant.findById("6026b181fb8ffa0ac289a7c1").select(
    //   "_id name returnPolicy"
    // );

    let brandName = faker.random.arrayElement([
      "DSQUARED2",
      "BURBERRY",
      "FENDI",
      "NEW ROCK",
      "MAX MARA",
      "CHLOÉ",
      "JACQUEMUS",
      "GUCCI",
      "AQUAZZURA",
      "MCM",
      "MOU",
      "BALMAIN",
      "GIUSEPPE ZANOTTI",
      "TESTONI",
      "CHRISTIAN DIOR",
      "SIMONETTA RAVIZZA",
      "TORY BURCH",
      "TOM FORD",
      "COACH",
      "VERSACE JEANS",
      "BRUNELLO CUCINELLI",
      "DOLCE & GABBANA",
      "CHURCH'S",
      "AMBUSH",
      "MARC JACOBS",
      "GOLDEN GOOSE",
      "BALLY",
      "BOTTEGA VENETA",
      "CELINE",
      "VALENTINO",
      "VALENTINO RED",
      "RALPH LAUREN",
      "ISABEL MARANT",
      "SALVATORE FERRAGAMO",
      "STELLA MCCARTNEY",
      "JIMMY CHOO",
      "PALM ANGELS",
      "LOUBOUTIN",
      "MSGM",
      "SAINT LAURENT",
      "ALEXANDER MCQUEEN",
      "ORCIANI",
      "GEDEBE",
      "MONCLER",
      "GIVENCHY",
      "MOSCHINO",
      "MISSONI",
      "POLLINI",
      "CALVIN KLEIN",
      "STUART WEITZMAN",
      "ETRO",
      "ALEXANDER WANG",
      "OFF-WHITE",
      "BULGARI",
      "BALENCIAGA",
      "PRADA",
      "VALENTINO GARAVANI",
      "HOGAN",
      "TOD'S",
      "BARRETT",
      "SCERVINO",
      "MIU MIU",
      "HERON PRESTON",
      "VERSACE",
      "VANS",
      "CONVERSE",
      "CASADEI",
      "ZEGNA",
      "TOMMY JEANS",
      "ARMANI JEANS",
      "NEW BALANCE",
      "PINKO",
      "RENÉ CAOVILLA",
      "LEATHER CROWN",
      "MIZUNO",
      "ATTICO",
      "WIZE AND OPE",
      "HERNO",
      "LOEWE",
      "L'AUTRECHOSE",
      "LANCASTER",
      "ROGER VIVIER",
      "DR. MARTENS",
      "ROBERTO FESTA",
      "UGG",
      "FABIANA FILIPPI",
      "LIU JO",
      "LANVIN",
      "FRED PERRY",
      "KENZO",
      "THOM BROWNE",
      "JOHN RICHMOND",
      "ZANELLATO",
      "DONDUP",
      "JW ANDERSON",
      "PHILIPPE MODEL",
      "GREEN GEORGE",
      "FAY",
      "N°21",
      "SANTONI",
      "HENDERSON",
      "BUSCEMI",
      "MULBERRY",
      "GUESS MARCIANO",
      "GUESS",
      "TRICKER'S",
      "CULT GAIA",
      "LA MARTINA",
      "NEIL BARRETT",
      "BIKKEMBERGS",
      "THE EDITOR",
      "LES PETITS JOUEURS",
      "3.1 PHILLIP LIM",
      "PROENZA SCHOULER",
      "EMPORIO ARMANI",
      "Y3 YAMAMOTO",
      "SEE BY CHLOÉ",
      "COMME DES GARÇON",
      "SONIA RYKIEL",
      "LOVE MOSCHINO",
      "VETEMENTS DESIGN",
      "SERGIO ROSSI",
      "ANYA HINDMARCH",
      "HUGO BOSS",
      "ALTUZARRA",
      "MICHAEL KORS",
      "FOSSIL",
      "TONYMOLY",
      "5 PROJECT",
      "HUNTER",
      "BELL AND ROSS",
      "CRUCIANI",
      "GCDS",
      "ARMANI EXCHANGE",
      "TED BAKER",
      "AQUA & ROCK",
      "LORO PIANA",
      "BARBA",
      "GUM BY GIANNI CHIARINI",
      "MR & MRS",
      "JOSHUA'S",
      "DKNY",
      "DR JART+",
      "MASERATI",
      "RICK OWENS",
      "PAULA CADEMARTORI",
      "BUFFALO",
      "FURLA",
      "REPRESENT",
      "JOMA",
      "BLAUER",
      "COLMAR",
      "MARCELO BURLON",
      "NAUTICA",
      "RAY-BAN",
      "FAUSTO PUGLISI",
      "MARNI",
      "VICTORIA BECKHAM",
      "STONE ISLAND",
      "DOUCAL'S",
      "COURREGES",
      "TISSOT",
      "GIORGIO ARMANI",
      "JOOP",
      "CULT",
      "BAUME AND MERCIER",
      "ROSSIGNOL",
      "LEO STUDIO DESIGN",
      "SERGIO TACCHINI",
      "PREMIATA",
      "MAISON MARGIELA",
      "KITON",
      "CLARKS",
      "COMMON PROJECTS",
      "PIERRE HARDY",
      "2STAR",
      "ORTIGNI",
      "ALTEA",
      "EASTPAK",
      "VEJA",
      "DIOR",
      "THE FACE SHOP",
      "VERSUS VERSACE",
      "BALLANTYNE",
      "CASTAÑER",
      "KATE SPADE",
      "ALVIERO MARTINI",
      "ERMANNO SCERVINO",
      "ANNA BAIGUERA",
      "DAVIDOFF",
      "UNDER ARMOUR",
      "ROBERTA DI CAMERINO",
      "SEIKO",
      "CHIARA FERRAGNI",
      "PHILIPP PLEIN",
      "OFFICINE CREATIVE",
      "CHARLOTTE OLYMPIA",
      "ASH",
      "INNISFREE",
      "DIADORA HERITAGE",
      "SCHUTZ",
      "DIESEL",
      "TOMMY HILFIGER",
      "CAR SHOE",
      "OPENING CEREMONY",
      "TWIN-SET",
      "GIENCHI",
      "IT'S SKIN",
      "PACO RABANNE",
      "MONT BLANC",
      "KARL LAGERFELD",
      "SUTOR MANTELLASSI",
      "ACNE STUDIOS",
      "ATLANTIC STARS",
      "COSRX",
      "LOUIS LEEMAN",
      "ISSEY MIYAKE",
      "POLICE",
      "LANEIGE",
      "REBECCA MINKOFF",
      "GANT EYEWEAR",
      "FREDERIQUE CONSTANT",
      "MIDO",
      "CK CALVIN KLEIN NEW COLLECTION",
      "FOSSIL-Q",
      "DANIEL WELLINGTON",
      "ASIANS",
      "ALYX",
      "ROCKSTAR",
      "GANNI",
      "424",
      "THE NORTHFACE",
      "A-COLD-WALL",
      "JAMES PERSE",
      "BARENA",
      "CALVIN KLEIN 205W39NYC",
      "PT 01",
      "DEPARTMENT FIVE",
      "EGGS",
      "SELF PORTRAIT",
      "MACALASTAIR",
      "ALESSANDRO GHERARDI",
      "PROTO CYCLE",
      "J. BRAND",
      "FOR ALL MANKIND",
      "BAND OF OUTSIDERS",
      "MEMINE",
      "HYDROGEN JEANS",
      "HAUTE",
      "INCOTEX RED",
      "NOTIFY",
      "MOTHER",
      "GERMANS",
      "ROBERTO COLLINA",
      "JOHN SMEDLEY",
      "VANGHER",
      "CURRENT ELLIOT",
      "PENCE",
      "TONELLO",
      "ELLEME",
      "ZIMMERMANN",
      "813",
      "JIL SANDER",
      "ALESSANDRA RICH",
      "MARY KATRANTZOU",
      "PLAN C",
      "ORIGINAL VINTAGE",
      "THE ATTICO",
      "SALVATORE SANTORO",
      "PARIS TEXAS",
      "JEREMY SCOTT",
      "TAGLIATORE",
      "ALANUI",
      "LANEUS",
      "639",
      "GREG LAUREN",
      "UNRAVEL",
      "CASABLANCA",
      "SE BY ICHO",
      "ROBERTO CAVALLI",
      "NICHOLAS KIRKWOOD",
      "THE GIGI",
      "ALEXANDRE BIRMAN",
      "LUCHINO",
      "SOPHIE HULME",
      "PACIOTTI",
      "R13",
      "VALEXTRA",
      "BOYY",
      "EMANUEL UNGARO",
      "DESA",
      "GIANVITO ROSSI",
      "CHLOE",
      "ARMA",
      "FRANCESCO RUSSO",
      "GIA COUTURE",
      "JUNIPER",
      "BANILA CO",
      "KAPRAAHA",
      "ALTER EGO",
      "SOME BY MI",
      "JUMISO",
      "ARAMIS",
      "ROMEOMERINO",
      "MOONLORD",
    ]);

    const brand = await Brand.findOne({ name: brandName });

    for (var i = 0; i < 8000; i++) {
      let product = {
        price: faker.commerce.price(),
        name: faker.commerce.productName(),
        year: 2020,
        weight: 100,
        season: faker.random.arrayElement(["winter", "summer"]),
        gender: faker.random.arrayElement(["MEN", "WOMEN", "UNISEX"]),
        color: faker.commerce.color(),
        merchant: mongoose.Types.ObjectId("6026b181fb8ffa0ac289a7c1"),
        // returnPolicy: [""],
        madein: faker.address.country(),
        composition: faker.commerce.productMaterial(),
        description: faker.lorem.paragraph(5),
        primaryColor: true,
        isDraft: false,
        isDraftReason: null,
        department: "bottoms",
        category: faker.random.arrayElement([
          "TROUSERS",
          "JEANS",
          "SKIRT",
          "PANTS",
          "PALAZZO",
          "TIGHTS",
          "SKIRTS",
          "SHORTS",
        ]),
      };

      product.brand = brand.name;
      product.brandSlug = brand.slug;
      product.productType = brand.brandType;
      product.rawPrice = (product.price * 0.9).toFixed(2);
      product.mrp = (product.price * 1.1).toFixed(2);
      product.originalPrice = product.price;
      product.images = [];

      product.slug =
        product.name
          .toLowerCase()
          .replace(/ /g, "-")
          .replace(/[^\w-]+/g, "") +
        "-" +
        Math.floor(Math.random() * 10000000000);

      let articleAttributes = {
        type: faker.random.arrayElement(["cotton", "silk", "jute"]),
        fit: faker.random.arrayElement(["yes", "no", "maybe"]),
      };

      product.articleAttributes = articleAttributes;

      let uniqueCode =
        faker.random.word(4).toUpperCase() +
        "-" +
        product.category.slice(0, 4).toUpperCase() +
        "-" +
        product.brand.slice(0, 4).toUpperCase() +
        "-" +
        product.name.match(/\b\w/g).join("").toUpperCase() +
        product.name.match(/\w\b/g).join("").toUpperCase();

      product.uniqueCode = uniqueCode;

      product.images.push({
        url: faker.random.arrayElement([
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110032/Two-Tone_Sleeveless_Dress_1_71cfe17f-1f8d-44e7-8cae-11b1aa2bc681_600x_pki9jb.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110032/shirt3_wudimk.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110031/mountain-fox-notebook_npe4pk.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110032/Striped_Funnelneck_Pullover_1_edb4c6e5-a27d-44a7-a4e1-80e167eabb7a_600x_ha6ixp.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110032/Twill_2-Button_Jacket_1_575565f5-ad34-4b1b-8a41-3a0b48e8b8c1_600x_g2ofxv.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110032/Tailored_Fit_Polo_Shirt_4_fbb62c6f-e20f-4e08-9b0d-ca08b7d1f792_1024x_gm2zj0.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110031/shirt1_mwx54x.jpg",
          "https://res.cloudinary.com/arktastic-pty-ltd/image/upload/v1607110032/shirt4_fj1wbj.jpg",
        ]),
      });

      await generateGenericTags(product);
      product.sizes = [
        { name: "S", quantity: 2, sku: "4830867_S" },
        { name: "M", quantity: 2, sku: "4830867_M" },
        { name: "L", quantity: 2, sku: "4830867_L" },
      ];

      //populating size_names from sizes
      let size_names = "";
      for (let size of product.sizes) {
        size_names = size_names + size.name + ",";
      }
      product.size_names = size_names.slice(0, -1);

      let totalCount = 0;
      for (let size of product.sizes) {
        totalCount = totalCount + size.quantity;
      }
      product.totalStockCount = totalCount;
      console.log(products.length);
      products.push(product);
    }
    await Product.insertMany(products);
  } catch (error) {
    console.error(error);
  }
};

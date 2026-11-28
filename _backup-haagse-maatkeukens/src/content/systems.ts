import type { Zone } from './solutions';

/**
 * SYSTEEMCATALOGUS — het beslag dat wij toepassen, per stuk.
 * ----------------------------------------------------------
 * Eén regel per systeem. De pagina /systemen toont ze met filter op
 * fabrikant en op plek in de keuken.
 *
 * Een systeem toevoegen: zet er een regel bij. `specs` gebruikt
 * labelsleutels die in src/i18n/{nl,pl,en}.ts onder `systems.spec` staan;
 * de waarde zelf is taalonafhankelijk (getal + eenheid).
 *
 * LET OP bij `url`: deze adressen komen uit zoekresultaten en zijn NIET
 * stuk voor stuk geopend en gecontroleerd. Controleer een link voordat je
 * hem aan een klant of leverancier doorgeeft.
 *
 * `isNew` markeert wat in 2025–2026 is gelanceerd.
 * `solution` verwijst naar een kaart in src/content/solutions.ts.
 */
export type SpecKey =
  | 'load' | 'cabinet' | 'door' | 'height' | 'depth' | 'length' | 'width'
  | 'travel' | 'thickness' | 'capacity' | 'power' | 'voltage' | 'diameter'
  | 'time' | 'speed' | 'airflow' | 'rating' | 'glass' | 'gap';

export type System = {
  maker: string;
  model: string;
  zone: Zone;
  /** id van de kaart op /oplossingen waar dit systeem bij hoort */
  solution: string;
  specs: readonly { readonly k: SpecKey; readonly v: string }[];
  /** fabrikantpagina — niet gecontroleerd, zie opmerking hierboven */
  url: string;
  isNew: boolean;
};

export const systems: readonly System[] = [
  { maker: 'Kesseböhmer', model: 'LeMans II', zone: 'onder', solution: 'hoekkastCarrousel', specs: [{ k: 'load', v: '25 kg / plank' }, { k: 'height', v: '600–750 mm' }, { k: 'door', v: '85°' }], url: 'https://www.galaxus.de/en/s4/product/kesseboehmer-corner-cabinet-swing-fittings-lemans-ii-arena-classic-highboard-for-corner-furniture-1--17539353', isNew: false },
  { maker: 'Kesseböhmer', model: 'REVO 90°', zone: 'onder', solution: 'hoekkastCarrousel', specs: [{ k: 'cabinet', v: '800×800 / 900×900 mm' }, { k: 'height', v: '660–860 mm' }, { k: 'load', v: '25 kg / plank' }], url: '', isNew: false },
  { maker: 'Kesseböhmer', model: 'Ventara', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [], url: 'https://www.woodandpanel.com/woodnews/article/kessebohmer-at-interzum-2025-innovations-in-motion/', isNew: true },
  { maker: 'Vauth-Sagel', model: 'VS CORNERSTONE MAXX', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [{ k: 'cabinet', v: '800 / 900 / 1000 mm' }, { k: 'door', v: '400–600 mm' }, { k: 'depth', v: 'min. 490 mm' }], url: 'https://vauth-sagel.de/us/en/product/vs-cornerstone-maxx-lava-l/5441a94c-e807-50de-ba65-8390a840b05b', isNew: false },
  { maker: 'Vauth-Sagel', model: 'VS COR Wheel Pro', zone: 'onder', solution: 'hoekkastCarrousel', specs: [{ k: 'load', v: '27,5 kg / plank' }, { k: 'diameter', v: 'Ø 680 mm' }, { k: 'height', v: '620 mm' }], url: 'https://kbis.com/exhibitor_news/shaping-the-future-of-kitchen-storage-with-vauth-sagel-at-kbis-2025/', isNew: true },
  { maker: 'Vauth-Sagel', model: 'VS COR Fold', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [{ k: 'cabinet', v: '800–1200 mm' }, { k: 'door', v: 'min. 400 mm' }, { k: 'load', v: '8 / 9,5 kg per mand' }], url: '', isNew: false },
  { maker: 'Peka', model: 'Magic Corner Comfort', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [{ k: 'load', v: '36 kg' }], url: 'https://www.architonic.com/en/product/peka-system-magic-corner-comfort-corner-pull-out/1561225', isNew: false },
  { maker: 'Peka', model: 'Magic Corner Standard', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [{ k: 'load', v: '32 kg' }], url: '', isNew: false },
  { maker: 'Ninka', model: 'Trigon', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [{ k: 'cabinet', v: 'min. 900 mm' }, { k: 'door', v: '450 / 500 / 600 mm' }, { k: 'load', v: '25 kg' }], url: 'https://ldlonline.co.uk/c-tl-45-01-g-trigon-corner-pull-out-grey', isNew: false },
  { maker: 'Starax', model: '3124', zone: 'onder', solution: 'hoekkastUitzwenk', specs: [{ k: 'load', v: '20 kg / mand' }], url: 'https://www.starwoodyapimarket.com/starax-3124-turntable-blind-corner-mechanism', isNew: false },
  { maker: 'Rejs', model: 'Corner Space Plus', zone: 'onder', solution: 'hoekkastCarrousel', specs: [{ k: 'diameter', v: 'Ø 510–820 mm' }], url: '', isNew: false },
  { maker: 'Kesseböhmer', model: 'DISPENSA', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'load', v: '100 kg' }, { k: 'cabinet', v: 'vanaf 300 mm' }, { k: 'height', v: '1900–2300 mm' }], url: 'https://www.hafele.com.de/en/product/larder-unit-pull-out-kesseboehmer-dispensa/P-01298378/', isNew: false },
  { maker: 'Kesseböhmer', model: 'DISPENSA junior', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'cabinet', v: '300–600 mm' }], url: 'https://kesseboehmer.com/en/storage-solutions/kitchen/base-units/dispensa-junior', isNew: false },
  { maker: 'Kesseböhmer', model: 'DISPENSA junior slim', zone: 'hoog', solution: 'smalleUittrek', specs: [{ k: 'cabinet', v: 'vanaf 150 mm' }], url: '', isNew: false },
  { maker: 'Vauth-Sagel', model: 'VS TAL Gate', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'cabinet', v: '450 / 500 / 600 mm' }, { k: 'height', v: '1700–2150 mm' }, { k: 'load', v: '20 kg / mand' }], url: 'https://vauth-sagel.com/us/en/press/interzum-2025', isNew: false },
  { maker: 'Vauth-Sagel', model: 'VS TAL Gate Pro', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'depth', v: '480 mm' }], url: '', isNew: true },
  { maker: 'Vauth-Sagel', model: 'VS TAL Larder', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'cabinet', v: '300 / 400 / 450 / 500 mm' }], url: '', isNew: false },
  { maker: 'Vauth-Sagel', model: 'VS Gate Rack', zone: 'hoog', solution: 'apothekerskast', specs: [], url: 'https://vauth-sagel.com/om/en/press/interzum-2025', isNew: true },
  { maker: 'Peka', model: 'Pleno Plus', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'load', v: '100 kg' }, { k: 'depth', v: '161 / 268 / 403 mm' }], url: 'https://peka.com/shop/en/s/larder-units/pleno-plus/', isNew: false },
  { maker: 'Rejs', model: 'Cargo Maxi', zone: 'hoog', solution: 'apothekerskast', specs: [{ k: 'cabinet', v: '150–600 mm' }], url: 'https://budujemydom.pl/files/igp/15604-226-227%20Rejs%202019.indd.pdf', isNew: false },
  { maker: 'Rejs', model: 'Cargo mini', zone: 'hoog', solution: 'smalleUittrek', specs: [{ k: 'cabinet', v: '150–600 mm' }], url: 'https://s1.meble.pl/gfx/meble/images/anna.jaroszynska/Instrukcja_do_dolnego.pdf', isNew: false },
  { maker: 'GTV', model: 'MOVIX PRO', zone: 'hoog', solution: 'smalleUittrek', specs: [{ k: 'cabinet', v: '150–400 mm' }, { k: 'load', v: '15 kg' }], url: 'https://gtv.com.pl/en/produkt/KO-150BO-01', isNew: false },
  { maker: 'Blum', model: 'SPACE TOWER', zone: 'hoog', solution: 'ladenToren', specs: [{ k: 'cabinet', v: '270–600 mm' }, { k: 'load', v: '40 / 70 kg' }], url: 'https://blum.com/spacetower', isNew: false },
  { maker: 'Blum', model: 'SPACE TWIN', zone: 'hoog', solution: 'smalleUittrek', specs: [{ k: 'cabinet', v: '185–250 mm' }, { k: 'load', v: '20 kg' }], url: 'https://blum.com/su/en/products/cabinet-applications/space-twin/programme', isNew: false },
  { maker: 'Hettich', model: 'Evisys', zone: 'hoog', solution: 'apparatuurAchterFront', specs: [{ k: 'load', v: 'deur tot 80 kg' }], url: 'https://www.hettich.com/en-us/press/detail/new-hettich-highlights-at-interzum-2025', isNew: true },
  { maker: 'Blum', model: 'SERVO-DRIVE flex', zone: 'hoog', solution: 'apparatuurAchterFront', specs: [{ k: 'time', v: '2,5 / 4 / 8 s' }, { k: 'height', v: 'koelkast vanaf 1700 mm' }], url: 'https://www.blum.com/gb/en/products/motion-technologies/servo-drive/servo-drive-flex/programme/', isNew: true },
  { maker: 'Blum', model: 'LEGRABOX', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'length', v: '270–650 mm' }, { k: 'load', v: '40 / 70 kg' }], url: 'https://www.blum.com/eu/en/products/boxsystems/legrabox/programme/', isNew: false },
  { maker: 'Blum', model: 'MERIVOBOX', zone: 'lade', solution: 'ladenToren', specs: [], url: '', isNew: false },
  { maker: 'Hettich', model: 'ArciTech', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'height', v: '78–282 mm' }, { k: 'length', v: '450–650 mm' }], url: 'https://www.slideshare.net/slideshow/hettich-drawer-systems/250577021', isNew: false },
  { maker: 'Hettich', model: 'AvanTech YOU', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'height', v: '101 / 139 mm' }, { k: 'load', v: '10 / 40 / 79 kg' }], url: '', isNew: false },
  { maker: 'Hettich', model: 'InnoTech Atira', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'height', v: '54 / 70 mm' }, { k: 'load', v: 'tot 50 kg' }], url: '', isNew: false },
  { maker: 'Grass', model: 'Nova Pro Scala', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'load', v: '70 kg' }], url: 'https://www.grass.eu/en/products/drawers/nova-pro-scala', isNew: false },
  { maker: 'Grass', model: 'Vionaro', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'load', v: '70 kg' }], url: '', isNew: false },
  { maker: 'GTV', model: 'Modern Box', zone: 'lade', solution: 'ladenToren', specs: [{ k: 'load', v: '40 kg' }], url: '', isNew: false },
  { maker: 'Blum', model: 'AMBIA-LINE', zone: 'lade', solution: 'ladeIndeling', specs: [], url: 'https://www.blum.com/nz/en/products/boxsystems/merivobox/programme/', isNew: false },
  { maker: 'Hettich', model: 'OrgaTray 440', zone: 'lade', solution: 'ladeIndeling', specs: [{ k: 'height', v: '55 mm' }], url: 'https://shop.hettich.com/ca_EN/pdf/product-data-sheet/9194999', isNew: false },
  { maker: 'Hettich', model: 'OrgaTray 510', zone: 'lade', solution: 'ladeIndeling', specs: [{ k: 'height', v: '35 mm' }], url: '', isNew: false },
  { maker: 'Häfele', model: 'Fineline', zone: 'lade', solution: 'ladeIndeling', specs: [], url: 'https://www.cabinetparts.com/p/hafele-organizers-kitchen-organizers-HAF55687604-p55445', isNew: false },
  { maker: 'Blum', model: 'SPACE STEP', zone: 'lade', solution: 'plintlade', specs: [{ k: 'load', v: '8 kg' }], url: 'https://www.blum.com/eu/en/products/cabinet-applications/space-step/overview/', isNew: false },
  { maker: 'Kesseböhmer', model: 'iMove', zone: 'boven', solution: 'kastlift', specs: [{ k: 'travel', v: '340 mm' }, { k: 'load', v: '8 kg' }, { k: 'cabinet', v: '500 / 600 / 900 mm' }, { k: 'depth', v: 'min. 267 mm' }], url: 'https://www.kesseboehmer.com/en/storage-solutions', isNew: false },
  { maker: 'Kesseböhmer', model: 'FREElift', zone: 'boven', solution: 'kastlift', specs: [], url: 'https://www.kesseboehmer.com/en/storage-solutions', isNew: false },
  { maker: 'Vauth-Sagel', model: 'VS TOP Down', zone: 'boven', solution: 'kastlift', specs: [], url: 'https://vauth-sagel.com/bh/en/products/product-variants/vs-top', isNew: true },
  { maker: 'Blum', model: 'AVENTOS HK top', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'load', v: 'tot 18 kg front' }], url: 'https://d2.blum.com/services/BEC003/kla0041-ep-432_ep_dok_bau_$sen-ph_$aof_$v2.pdf', isNew: false },
  { maker: 'Blum', model: 'AVENTOS HK-S', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'height', v: '186–610 mm' }, { k: 'cabinet', v: 'tot 1828 mm' }], url: '', isNew: false },
  { maker: 'Blum', model: 'AVENTOS top', zone: 'boven', solution: 'klepDeur', specs: [], url: 'https://kbbfocus.com/news/4703-blum-uk-unveils-aventos-top-next-generation-of-lift-systems', isNew: true },
  { maker: 'Blum', model: 'AVENTOS HF', zone: 'boven', solution: 'vouwklep', specs: [], url: 'https://www.blum.com/aa/en/products/liftsystems/aventos/overview/', isNew: false },
  { maker: 'Hettich', model: 'Lift Advanced HK', zone: 'boven', solution: 'klepDeur', specs: [], url: '', isNew: false },
  { maker: 'Hettich', model: 'Lift Advanced HL', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'load', v: '1,7–14,9 kg' }], url: '', isNew: false },
  { maker: 'Hettich', model: 'Lift Advanced HF', zone: 'boven', solution: 'vouwklep', specs: [], url: '', isNew: false },
  { maker: 'Salice', model: 'WIND', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'door', v: '220–610 mm' }, { k: 'load', v: '1,5–24 kg' }, { k: 'cabinet', v: 'tot 1200 mm' }], url: 'https://www.salice.com/media/Catalog/lift-systems-and-systems-for-fall-flaps/wind/Salice_WIND_D0CASA013ENG.pdf', isNew: false },
  { maker: 'Grass', model: 'KINVARO T-Slim', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'thickness', v: '12 mm' }, { k: 'cabinet', v: '450–1200 mm' }], url: 'https://files.autospec.com/za/grass/brochures/2022_grass_catalogue_a4_digital.pdf', isNew: false },
  { maker: 'Kesseböhmer', model: 'FREEslim', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'thickness', v: '8 mm' }], url: 'https://www.woodandpanel.com/woodnews/article/kessebohmer-at-interzum-2025-innovations-in-motion/', isNew: true },
  { maker: 'Häfele', model: 'Free fold', zone: 'boven', solution: 'vouwklep', specs: [{ k: 'height', v: '450–1040 mm' }], url: 'https://www.hafele.com.de/en/info/-/332797/', isNew: false },
  { maker: 'Häfele', model: 'Free up', zone: 'boven', solution: 'klepDeur', specs: [{ k: 'height', v: '320–600 mm' }], url: '', isNew: false },
  { maker: 'REHAU', model: 'RAUVOLET vetro-line', zone: 'boven', solution: 'rolluikkast', specs: [], url: 'https://www.rehau.com/za-en/roller-shutter-range-rauvolet-vetro-line-tambour-doors', isNew: false },
  { maker: 'Hettich', model: 'Avosys', zone: 'boven', solution: 'glasFront', specs: [], url: 'https://www.hettich.com/en-us/press/detail/new-hettich-highlights-at-interzum-2025', isNew: true },
  { maker: 'Häfele', model: 'aluminium glasdeurprofiel', zone: 'boven', solution: 'glasFront', specs: [{ k: 'glass', v: '4 mm' }], url: '', isNew: false },
  { maker: 'Blum', model: 'TIP-ON BLUMOTION', zone: 'front', solution: 'greeploos', specs: [{ k: 'gap', v: '2,5 mm' }], url: 'https://www.blum.com/eu/en/products/news-specials/handleless/programme/', isNew: false },
  { maker: 'Blum', model: 'SERVO-DRIVE', zone: 'front', solution: 'greeploos', specs: [], url: 'https://www.blum.com/in/en/products/cabinet-applications/space-step/overview/', isNew: false },
  { maker: 'Hettich', model: 'Push to open Silent', zone: 'front', solution: 'greeploos', specs: [{ k: 'power', v: '4× AA' }], url: 'https://www.eboss.co.nz/library/hettich/push-to-open-silent-for-hinged-doors', isNew: false },
  { maker: 'Hettich', model: 'Easys', zone: 'front', solution: 'greeploos', specs: [{ k: 'time', v: '4–8 s' }], url: '', isNew: false },
  { maker: 'Häfele', model: 'Gola System B / C / D / E', zone: 'front', solution: 'greeploos', specs: [], url: '', isNew: false },
  { maker: 'Häfele', model: 'Slido F-Flush57', zone: 'front', solution: 'greeploos', specs: [], url: 'https://www.hafele.com.de/en/info/landingpages/interzum-2025/350611/', isNew: true },
  { maker: 'Häfele', model: 'HAWA-Concepta 25 / 30 / 50', zone: 'front', solution: 'wegschuifDeuren', specs: [{ k: 'door', v: '300–900 mm' }, { k: 'thickness', v: '19–50 mm' }, { k: 'load', v: '25 / 30 / 50 kg' }], url: '', isNew: false },
  { maker: 'Salice', model: 'Eclipse', zone: 'front', solution: 'wegschuifDeuren', specs: [{ k: 'load', v: 'tot 30 kg' }], url: 'https://www.furnitureproduction.net/products/salice-introduce-its-eclipse-pocket-door-system', isNew: false },
  { maker: 'Salice', model: 'Exedra2', zone: 'front', solution: 'wegschuifDeuren', specs: [], url: 'https://www.interzum.com/en/magazine/articles/looking-to-the-future-winners-of-the-interzum-award-2025.php', isNew: true },
  { maker: 'Hettich', model: 'WingLine L', zone: 'front', solution: 'wegschuifDeuren', specs: [{ k: 'load', v: '25 kg' }, { k: 'height', v: 'tot 2400 mm' }], url: 'https://www.hettich.com/en-nz/products/folding-door-systems', isNew: false },
  { maker: 'Häfele', model: 'Loox 5', zone: 'front', solution: 'verlichting', specs: [{ k: 'voltage', v: '24 V' }], url: 'https://www.hafele.com.de/en/info/about-haefele/own-house-assortments/haefele-loox-5/96265/', isNew: false },
  { maker: 'Hettich', model: 'AvanTech YOU Illumination', zone: 'front', solution: 'verlichting', specs: [], url: 'https://www.hettich.com/en-us/press/detail/new-hettich-highlights-at-interzum-2025', isNew: true },
  { maker: 'Hailo', model: 'Cargo Synchro', zone: 'onder', solution: 'afvalscheiding', specs: [{ k: 'cabinet', v: '300–600 mm' }, { k: 'capacity', v: '44–56 l' }], url: 'https://www.hafele.co.uk/en/product/pull-out-waste-bin-triple-bin-hailo-cargo-synchro/50258507/', isNew: false },
  { maker: 'Vauth-Sagel', model: 'VS ENVI Space', zone: 'onder', solution: 'afvalscheiding', specs: [], url: 'https://www.galaxus.de/en/s2/product/vauth-sagel-vs-envi-space-waste-separation-system-kb-400-mm-1-x-22-litres-lava-grey-22-l-household-b-46323463', isNew: false },
  { maker: 'Naber', model: 'Cox Base', zone: 'onder', solution: 'afvalscheiding', specs: [{ k: 'cabinet', v: '500–1200 mm' }], url: '', isNew: false },
  { maker: 'Franke', model: 'Sorter 350', zone: 'onder', solution: 'afvalscheiding', specs: [], url: '', isNew: false },
  { maker: 'Rejs', model: 'Praktiko 60', zone: 'onder', solution: 'afvalscheiding', specs: [{ k: 'cabinet', v: '600 mm' }], url: '', isNew: false },
  { maker: 'Häfele', model: '822.74.950', zone: 'werkblad', solution: 'stopcontactWerkblad', specs: [{ k: 'voltage', v: '230 V' }], url: '', isNew: false },
  { maker: 'EVOline', model: 'Port', zone: 'werkblad', solution: 'stopcontactWerkblad', specs: [], url: 'https://www.architonic.com/en/product/evoline-port/1201198', isNew: false },
  { maker: 'Bachmann', model: 'ELEVATOR 2', zone: 'werkblad', solution: 'stopcontactWerkblad', specs: [{ k: 'diameter', v: 'Ø 80 mm' }, { k: 'depth', v: '180 mm' }, { k: 'rating', v: 'IP54' }], url: 'https://www.bachmann.com/ocs/en-gb/bm/elevator-2-18542-p/', isNew: false },
  { maker: 'Naber', model: 'VersaCharger', zone: 'werkblad', solution: 'draadloosLaden', specs: [{ k: 'diameter', v: 'Ø 80 mm' }, { k: 'power', v: '15 W' }], url: 'https://naber.com/en/VersaCharger-black-matt/7053309', isNew: false },
  { maker: 'FreePower', model: 'worktop charging', zone: 'werkblad', solution: 'draadloosLaden', specs: [{ k: 'power', v: '3 × 15 W' }], url: '', isNew: true },
  { maker: 'Häfele', model: 'LUNCH 505.73.946', zone: 'werkblad', solution: 'uittrekTafel', specs: [{ k: 'length', v: '969 mm' }, { k: 'load', v: '60 kg' }], url: '', isNew: false },
  { maker: 'Kesseböhmer', model: 'TopFlex', zone: 'werkblad', solution: 'uittrekTafel', specs: [{ k: 'cabinet', v: '450–900 mm' }], url: 'https://www.kesseboehmer.com/en/storage-solutions/kitchen/tables/topflex', isNew: false },
  { maker: 'Kesseböhmer', model: 'ergoAGENT base', zone: 'werkblad', solution: 'verstelbareHoogte', specs: [{ k: 'load', v: '1000 kg' }, { k: 'speed', v: '10 mm/s' }, { k: 'travel', v: '200 mm' }], url: '', isNew: true },
  { maker: 'Kesseböhmer', model: 'ergoAGENT mono', zone: 'werkblad', solution: 'verstelbareHoogte', specs: [{ k: 'load', v: '40 kg' }, { k: 'travel', v: '450 mm' }], url: '', isNew: true },
  { maker: 'BORA', model: 'Professional 3.0', zone: 'werkblad', solution: 'afzuigInWerkblad', specs: [{ k: 'cabinet', v: 'min. 900 mm' }, { k: 'airflow', v: 'tot 613 m³/u' }], url: 'https://www.bora.com/en-gb/cooktop-extractor-systems/professional-3-0', isNew: false },
  { maker: 'BORA', model: 'Classic 2.0', zone: 'werkblad', solution: 'afzuigInWerkblad', specs: [{ k: 'cabinet', v: 'min. 800 mm' }], url: '', isNew: false },
  { maker: 'Elica', model: 'NikolaTesla Fit', zone: 'werkblad', solution: 'afzuigInWerkblad', specs: [{ k: 'width', v: '60 / 72 cm' }], url: '', isNew: false },
  { maker: 'Miele', model: 'downdraft', zone: 'werkblad', solution: 'afzuigInWerkblad', specs: [], url: 'https://www.miele.de/en/m/efficiency-meets-aesthetics-new-downdraft-extractor-hoods-from-miele-7816.htm', isNew: true },
  { maker: 'TPB Tech', model: 'invisible hob', zone: 'werkblad', solution: 'onzichtbareKookplaat', specs: [{ k: 'thickness', v: 'Neolith 6 mm' }], url: '', isNew: true },
  { maker: 'InvisaCook', model: 'InvisaCook', zone: 'werkblad', solution: 'onzichtbareKookplaat', specs: [{ k: 'thickness', v: 'steen 12–20 mm' }], url: 'https://www.cawdorstonegallery.co.uk/news/what-is-invisacook-the-invisible-induction-hob-explained/', isNew: true },
];

export const makers = (): string[] =>
  [...new Set(systems.map((s) => s.maker))].sort((a, b) => a.localeCompare(b));

export const newSystems = (): readonly System[] => systems.filter((s) => s.isNew);
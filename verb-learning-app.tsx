"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BookOpen, CheckCircle, XCircle, RotateCcw, Trophy } from "lucide-react"

interface Verb {
  infinitive: string
  english: string
  present: { ik: string; jij: string; hij: string }
  past: { ik: string; jij: string; hij: string }
  pastParticiple: string
  category: "regular" | "irregular"
}

const dutchVerbs: Verb[] = [
  {
    infinitive: "zijn",
    english: "to be",
    present: { ik: "ben", jij: "bent", hij: "is" },
    past: { ik: "was", jij: "was", hij: "was" },
    pastParticiple: "geweest",
    category: "irregular",
  },
  {
    infinitive: "hebben",
    english: "to have",
    present: { ik: "heb", jij: "hebt", hij: "heeft" },
    past: { ik: "had", jij: "had", hij: "had" },
    pastParticiple: "gehad",
    category: "irregular",
  },
  {
    infinitive: "maken",
    english: "to make",
    present: { ik: "maak", jij: "maakt", hij: "maakt" },
    past: { ik: "maakte", jij: "maakte", hij: "maakte" },
    pastParticiple: "gemaakt",
    category: "regular",
  },
  {
    infinitive: "gaan",
    english: "to go",
    present: { ik: "ga", jij: "gaat", hij: "gaat" },
    past: { ik: "ging", jij: "ging", hij: "ging" },
    pastParticiple: "gegaan",
    category: "irregular",
  },
  {
    infinitive: "werken",
    english: "to work",
    present: { ik: "werk", jij: "werkt", hij: "werkt" },
    past: { ik: "werkte", jij: "werkte", hij: "werkte" },
    pastParticiple: "gewerkt",
    category: "regular",
  },
  {
    infinitive: "komen",
    english: "to come",
    present: { ik: "kom", jij: "komt", hij: "komt" },
    past: { ik: "kwam", jij: "kwam", hij: "kwam" },
    pastParticiple: "gekomen",
    category: "irregular",
  },
  {
    infinitive: "zien",
    english: "to see",
    present: { ik: "zie", jij: "ziet", hij: "ziet" },
    past: { ik: "zag", jij: "zag", hij: "zag" },
    pastParticiple: "gezien",
    category: "irregular",
  },
  {
    infinitive: "wonen",
    english: "to live",
    present: { ik: "woon", jij: "woont", hij: "woont" },
    past: { ik: "woonde", jij: "woonde", hij: "woonde" },
    pastParticiple: "gewoond",
    category: "regular",
  },
  {
    infinitive: "eten",
    english: "to eat",
    present: { ik: "eet", jij: "eet", hij: "eet" },
    past: { ik: "at", jij: "at", hij: "at" },
    pastParticiple: "gegeten",
    category: "irregular",
  },
  {
    infinitive: "drinken",
    english: "to drink",
    present: { ik: "drink", jij: "drinkt", hij: "drinkt" },
    past: { ik: "dronk", jij: "dronk", hij: "dronk" },
    pastParticiple: "gedronken",
    category: "irregular",
  },
  {
    infinitive: "leren",
    english: "to learn",
    present: { ik: "leer", jij: "leert", hij: "leert" },
    past: { ik: "leerde", jij: "leerde", hij: "leerde" },
    pastParticiple: "geleerd",
    category: "regular",
  },
  {
    infinitive: "spreken",
    english: "to speak",
    present: { ik: "spreek", jij: "spreekt", hij: "spreekt" },
    past: { ik: "sprak", jij: "sprak", hij: "sprak" },
    pastParticiple: "gesproken",
    category: "irregular",
  },
  {
    infinitive: "kopen",
    english: "to buy",
    present: { ik: "koop", jij: "koopt", hij: "koopt" },
    past: { ik: "kocht", jij: "kocht", hij: "kocht" },
    pastParticiple: "gekocht",
    category: "irregular",
  },
  {
    infinitive: "spelen",
    english: "to play",
    present: { ik: "speel", jij: "speelt", hij: "speelt" },
    past: { ik: "speelde", jij: "speelde", hij: "speelde" },
    pastParticiple: "gespeeld",
    category: "regular",
  },
  {
    infinitive: "lopen",
    english: "to walk",
    present: { ik: "loop", jij: "loopt", hij: "loopt" },
    past: { ik: "liep", jij: "liep", hij: "liep" },
    pastParticiple: "gelopen",
    category: "irregular",
  },
  {
    infinitive: "denken",
    english: "to think",
    present: { ik: "denk", jij: "denkt", hij: "denkt" },
    past: { ik: "dacht", jij: "dacht", hij: "dacht" },
    pastParticiple: "gedacht",
    category: "irregular",
  },
  {
    infinitive: "vinden",
    english: "to find",
    present: { ik: "vind", jij: "vindt", hij: "vindt" },
    past: { ik: "vond", jij: "vond", hij: "vond" },
    pastParticiple: "gevonden",
    category: "irregular",
  },
  {
    infinitive: "horen",
    english: "to hear",
    present: { ik: "hoor", jij: "hoort", hij: "hoort" },
    past: { ik: "hoorde", jij: "hoorde", hij: "hoorde" },
    pastParticiple: "gehoord",
    category: "regular",
  },
  {
    infinitive: "schrijven",
    english: "to write",
    present: { ik: "schrijf", jij: "schrijft", hij: "schrijft" },
    past: { ik: "schreef", jij: "schreef", hij: "schreef" },
    pastParticiple: "geschreven",
    category: "irregular",
  },
  {
    infinitive: "lezen",
    english: "to read",
    present: { ik: "lees", jij: "leest", hij: "leest" },
    past: { ik: "las", jij: "las", hij: "las" },
    pastParticiple: "gelezen",
    category: "irregular",
  },
  {
    infinitive: "slapen",
    english: "to sleep",
    present: { ik: "slaap", jij: "slaapt", hij: "slaapt" },
    past: { ik: "sliep", jij: "sliep", hij: "sliep" },
    pastParticiple: "geslapen",
    category: "irregular",
  },
  {
    infinitive: "kijken",
    english: "to look/watch",
    present: { ik: "kijk", jij: "kijkt", hij: "kijkt" },
    past: { ik: "keek", jij: "keek", hij: "keek" },
    pastParticiple: "gekeken",
    category: "irregular",
  },
  {
    infinitive: "praten",
    english: "to talk",
    present: { ik: "praat", jij: "praat", hij: "praat" },
    past: { ik: "praatte", jij: "praatte", hij: "praatte" },
    pastParticiple: "gepraat",
    category: "regular",
  },
  {
    infinitive: "rijden",
    english: "to drive",
    present: { ik: "rijd", jij: "rijdt", hij: "rijdt" },
    past: { ik: "reed", jij: "reed", hij: "reed" },
    pastParticiple: "gereden",
    category: "irregular",
  },
  {
    infinitive: "vliegen",
    english: "to fly",
    present: { ik: "vlieg", jij: "vliegt", hij: "vliegt" },
    past: { ik: "vloog", jij: "vloog", hij: "vloog" },
    pastParticiple: "gevlogen",
    category: "irregular",
  },
  {
    infinitive: "zwemmen",
    english: "to swim",
    present: { ik: "zwem", jij: "zwemt", hij: "zwemt" },
    past: { ik: "zwom", jij: "zwom", hij: "zwom" },
    pastParticiple: "gezwommen",
    category: "irregular",
  },
  {
    infinitive: "zingen",
    english: "to sing",
    present: { ik: "zing", jij: "zingt", hij: "zingt" },
    past: { ik: "zong", jij: "zong", hij: "zong" },
    pastParticiple: "gezongen",
    category: "irregular",
  },
  {
    infinitive: "dansen",
    english: "to dance",
    present: { ik: "dans", jij: "danst", hij: "danst" },
    past: { ik: "danste", jij: "danste", hij: "danste" },
    pastParticiple: "gedanst",
    category: "regular",
  },
  {
    infinitive: "koken",
    english: "to cook",
    present: { ik: "kook", jij: "kookt", hij: "kookt" },
    past: { ik: "kookte", jij: "kookte", hij: "kookte" },
    pastParticiple: "gekookt",
    category: "regular",
  },
  {
    infinitive: "wassen",
    english: "to wash",
    present: { ik: "was", jij: "wast", hij: "wast" },
    past: { ik: "waste", jij: "waste", hij: "waste" },
    pastParticiple: "gewassen",
    category: "regular",
  },
  {
    infinitive: "schoonmaken",
    english: "to clean",
    present: { ik: "maak schoon", jij: "maakt schoon", hij: "maakt schoon" },
    past: { ik: "maakte schoon", jij: "maakte schoon", hij: "maakte schoon" },
    pastParticiple: "schoongemaakt",
    category: "regular",
  },
  {
    infinitive: "studeren",
    english: "to study",
    present: { ik: "studeer", jij: "studeert", hij: "studeert" },
    past: { ik: "studeerde", jij: "studeerde", hij: "studeerde" },
    pastParticiple: "gestudeerd",
    category: "regular",
  },
  {
    infinitive: "beginnen",
    english: "to begin",
    present: { ik: "begin", jij: "begint", hij: "begint" },
    past: { ik: "begon", jij: "begon", hij: "begon" },
    pastParticiple: "begonnen",
    category: "irregular",
  },
  {
    infinitive: "stoppen",
    english: "to stop",
    present: { ik: "stop", jij: "stopt", hij: "stopt" },
    past: { ik: "stopte", jij: "stopte", hij: "stopte" },
    pastParticiple: "gestopt",
    category: "regular",
  },
  {
    infinitive: "helpen",
    english: "to help",
    present: { ik: "help", jij: "helpt", hij: "helpt" },
    past: { ik: "hielp", jij: "hielp", hij: "hielp" },
    pastParticiple: "geholpen",
    category: "irregular",
  },
  {
    infinitive: "vergeten",
    english: "to forget",
    present: { ik: "vergeet", jij: "vergeet", hij: "vergeet" },
    past: { ik: "vergat", jij: "vergat", hij: "vergat" },
    pastParticiple: "vergeten",
    category: "irregular",
  },
  {
    infinitive: "onthouden",
    english: "to remember",
    present: { ik: "onthoud", jij: "onthoudt", hij: "onthoudt" },
    past: { ik: "onthield", jij: "onthield", hij: "onthield" },
    pastParticiple: "onthouden",
    category: "irregular",
  },
  {
    infinitive: "voelen",
    english: "to feel",
    present: { ik: "voel", jij: "voelt", hij: "voelt" },
    past: { ik: "voelde", jij: "voelde", hij: "voelde" },
    pastParticiple: "gevoeld",
    category: "regular",
  },
  {
    infinitive: "ruiken",
    english: "to smell",
    present: { ik: "ruik", jij: "ruikt", hij: "ruikt" },
    past: { ik: "rook", jij: "rook", hij: "rook" },
    pastParticiple: "geroken",
    category: "irregular",
  },
  {
    infinitive: "proeven",
    english: "to taste",
    present: { ik: "proef", jij: "proeft", hij: "proeft" },
    past: { ik: "proefde", jij: "proefde", hij: "proefde" },
    pastParticiple: "geproefd",
    category: "regular",
  },
  {
    infinitive: "aanraken",
    english: "to touch",
    present: { ik: "raak aan", jij: "raakt aan", hij: "raakt aan" },
    past: { ik: "raakte aan", jij: "raakte aan", hij: "raakte aan" },
    pastParticiple: "aangeraakt",
    category: "regular",
  },
  {
    infinitive: "openen",
    english: "to open",
    present: { ik: "open", jij: "opent", hij: "opent" },
    past: { ik: "opende", jij: "opende", hij: "opende" },
    pastParticiple: "geopend",
    category: "regular",
  },
  {
    infinitive: "sluiten",
    english: "to close",
    present: { ik: "sluit", jij: "sluit", hij: "sluit" },
    past: { ik: "sloot", jij: "sloot", hij: "sloot" },
    pastParticiple: "gesloten",
    category: "irregular",
  },
  {
    infinitive: "pakken",
    english: "to take/grab",
    present: { ik: "pak", jij: "pakt", hij: "pakt" },
    past: { ik: "pakte", jij: "pakte", hij: "pakte" },
    pastParticiple: "gepakt",
    category: "regular",
  },
  {
    infinitive: "geven",
    english: "to give",
    present: { ik: "geef", jij: "geeft", hij: "geeft" },
    past: { ik: "gaf", jij: "gaf", hij: "gaf" },
    pastParticiple: "gegeven",
    category: "irregular",
  },
  {
    infinitive: "krijgen",
    english: "to get/receive",
    present: { ik: "krijg", jij: "krijgt", hij: "krijgt" },
    past: { ik: "kreeg", jij: "kreeg", hij: "kreeg" },
    pastParticiple: "gekregen",
    category: "irregular",
  },
  {
    infinitive: "brengen",
    english: "to bring",
    present: { ik: "breng", jij: "brengt", hij: "brengt" },
    past: { ik: "bracht", jij: "bracht", hij: "bracht" },
    pastParticiple: "gebracht",
    category: "irregular",
  },
  {
    infinitive: "halen",
    english: "to fetch/get",
    present: { ik: "haal", jij: "haalt", hij: "haalt" },
    past: { ik: "haalde", jij: "haalde", hij: "haalde" },
    pastParticiple: "gehaald",
    category: "regular",
  },
  {
    infinitive: "zoeken",
    english: "to search",
    present: { ik: "zoek", jij: "zoekt", hij: "zoekt" },
    past: { ik: "zocht", jij: "zocht", hij: "zocht" },
    pastParticiple: "gezocht",
    category: "irregular",
  },
  {
    infinitive: "verliezen",
    english: "to lose",
    present: { ik: "verlies", jij: "verliest", hij: "verliest" },
    past: { ik: "verloor", jij: "verloor", hij: "verloor" },
    pastParticiple: "verloren",
    category: "irregular",
  },
  {
    infinitive: "winnen",
    english: "to win",
    present: { ik: "win", jij: "wint", hij: "wint" },
    past: { ik: "won", jij: "won", hij: "won" },
    pastParticiple: "gewonnen",
    category: "irregular",
  },
  {
    infinitive: "vechten",
    english: "to fight",
    present: { ik: "vecht", jij: "vecht", hij: "vecht" },
    past: { ik: "vocht", jij: "vocht", hij: "vocht" },
    pastParticiple: "gevochten",
    category: "irregular",
  },
  {
    infinitive: "lachen",
    english: "to laugh",
    present: { ik: "lach", jij: "lacht", hij: "lacht" },
    past: { ik: "lachte", jij: "lachte", hij: "lachte" },
    pastParticiple: "gelachen",
    category: "regular",
  },
  {
    infinitive: "huilen",
    english: "to cry",
    present: { ik: "huil", jij: "huilt", hij: "huilt" },
    past: { ik: "huilde", jij: "huilde", hij: "huilde" },
    pastParticiple: "gehuild",
    category: "regular",
  },
  {
    infinitive: "schreeuwen",
    english: "to shout",
    present: { ik: "schreeuw", jij: "schreeuwt", hij: "schreeuwt" },
    past: { ik: "schreeuwde", jij: "schreeuwde", hij: "schreeuwde" },
    pastParticiple: "geschreeuwd",
    category: "regular",
  },
  {
    infinitive: "fluisteren",
    english: "to whisper",
    present: { ik: "fluister", jij: "fluistert", hij: "fluistert" },
    past: { ik: "fluisterde", jij: "fluisterde", hij: "fluisterde" },
    pastParticiple: "gefluisterd",
    category: "regular",
  },
  {
    infinitive: "vragen",
    english: "to ask",
    present: { ik: "vraag", jij: "vraagt", hij: "vraagt" },
    past: { ik: "vroeg", jij: "vroeg", hij: "vroeg" },
    pastParticiple: "gevraagd",
    category: "irregular",
  },
  {
    infinitive: "antwoorden",
    english: "to answer",
    present: { ik: "antwoord", jij: "antwoordt", hij: "antwoordt" },
    past: { ik: "antwoordde", jij: "antwoordde", hij: "antwoordde" },
    pastParticiple: "geantwoord",
    category: "regular",
  },
  {
    infinitive: "vertellen",
    english: "to tell",
    present: { ik: "vertel", jij: "vertelt", hij: "vertelt" },
    past: { ik: "vertelde", jij: "vertelde", hij: "vertelde" },
    pastParticiple: "verteld",
    category: "regular",
  },
  {
    infinitive: "uitleggen",
    english: "to explain",
    present: { ik: "leg uit", jij: "legt uit", hij: "legt uit" },
    past: { ik: "legde uit", jij: "legde uit", hij: "legde uit" },
    pastParticiple: "uitgelegd",
    category: "regular",
  },
  {
    infinitive: "begrijpen",
    english: "to understand",
    present: { ik: "begrijp", jij: "begrijpt", hij: "begrijpt" },
    past: { ik: "begreep", jij: "begreep", hij: "begreep" },
    pastParticiple: "begrepen",
    category: "irregular",
  },
  {
    infinitive: "kennen",
    english: "to know (person/place)",
    present: { ik: "ken", jij: "kent", hij: "kent" },
    past: { ik: "kende", jij: "kende", hij: "kende" },
    pastParticiple: "gekend",
    category: "regular",
  },
  {
    infinitive: "weten",
    english: "to know (fact)",
    present: { ik: "weet", jij: "weet", hij: "weet" },
    past: { ik: "wist", jij: "wist", hij: "wist" },
    pastParticiple: "geweten",
    category: "irregular",
  },
  {
    infinitive: "geloven",
    english: "to believe",
    present: { ik: "geloof", jij: "gelooft", hij: "gelooft" },
    past: { ik: "geloofde", jij: "geloofde", hij: "geloofde" },
    pastParticiple: "geloofd",
    category: "regular",
  },
  {
    infinitive: "hopen",
    english: "to hope",
    present: { ik: "hoop", jij: "hoopt", hij: "hoopt" },
    past: { ik: "hoopte", jij: "hoopte", hij: "hoopte" },
    pastParticiple: "gehoopt",
    category: "regular",
  },
  {
    infinitive: "wensen",
    english: "to wish",
    present: { ik: "wens", jij: "wenst", hij: "wenst" },
    past: { ik: "wenste", jij: "wenste", hij: "wenste" },
    pastParticiple: "gewenst",
    category: "regular",
  },
  {
    infinitive: "dromen",
    english: "to dream",
    present: { ik: "droom", jij: "droomt", hij: "droomt" },
    past: { ik: "droomde", jij: "droomde", hij: "droomde" },
    pastParticiple: "gedroomd",
    category: "regular",
  },
  {
    infinitive: "wakker worden",
    english: "to wake up",
    present: { ik: "word wakker", jij: "wordt wakker", hij: "wordt wakker" },
    past: { ik: "werd wakker", jij: "werd wakker", hij: "werd wakker" },
    pastParticiple: "wakker geworden",
    category: "irregular",
  },
  {
    infinitive: "opstaan",
    english: "to get up",
    present: { ik: "sta op", jij: "staat op", hij: "staat op" },
    past: { ik: "stond op", jij: "stond op", hij: "stond op" },
    pastParticiple: "opgestaan",
    category: "irregular",
  },
  {
    infinitive: "aankleden",
    english: "to get dressed",
    present: { ik: "kleed aan", jij: "kleedt aan", hij: "kleedt aan" },
    past: { ik: "kleedde aan", jij: "kleedde aan", hij: "kleedde aan" },
    pastParticiple: "aangekleed",
    category: "regular",
  },
  {
    infinitive: "uitkleden",
    english: "to undress",
    present: { ik: "kleed uit", jij: "kleedt uit", hij: "kleedt uit" },
    past: { ik: "kleedde uit", jij: "kleedde uit", hij: "kleedde uit" },
    pastParticiple: "uitgekleed",
    category: "regular",
  },
  {
    infinitive: "douchen",
    english: "to shower",
    present: { ik: "douche", jij: "doucht", hij: "doucht" },
    past: { ik: "douchte", jij: "douchte", hij: "douchte" },
    pastParticiple: "gedoucht",
    category: "regular",
  },
  {
    infinitive: "baden",
    english: "to bathe",
    present: { ik: "baad", jij: "baadt", hij: "baadt" },
    past: { ik: "baadde", jij: "baadde", hij: "baadde" },
    pastParticiple: "gebaad",
    category: "regular",
  },
  {
    infinitive: "kammen",
    english: "to comb",
    present: { ik: "kam", jij: "kamt", hij: "kamt" },
    past: { ik: "kamde", jij: "kamde", hij: "kamde" },
    pastParticiple: "gekamd",
    category: "regular",
  },
  {
    infinitive: "poetsen",
    english: "to brush (teeth)",
    present: { ik: "poets", jij: "poetst", hij: "poetst" },
    past: { ik: "poetste", jij: "poetste", hij: "poetste" },
    pastParticiple: "gepoetst",
    category: "regular",
  },
  {
    infinitive: "ontbijten",
    english: "to have breakfast",
    present: { ik: "ontbijt", jij: "ontbijt", hij: "ontbijt" },
    past: { ik: "ontbeet", jij: "ontbeet", hij: "ontbeet" },
    pastParticiple: "ontbeten",
    category: "irregular",
  },
  {
    infinitive: "lunchen",
    english: "to have lunch",
    present: { ik: "lunch", jij: "luncht", hij: "luncht" },
    past: { ik: "lunchte", jij: "lunchte", hij: "lunchte" },
    pastParticiple: "geluncht",
    category: "regular",
  },
  {
    infinitive: "dineren",
    english: "to have dinner",
    present: { ik: "dineer", jij: "dineert", hij: "dineert" },
    past: { ik: "dineerde", jij: "dineerde", hij: "dineerde" },
    pastParticiple: "gedineerd",
    category: "regular",
  },
  {
    infinitive: "betalen",
    english: "to pay",
    present: { ik: "betaal", jij: "betaalt", hij: "betaalt" },
    past: { ik: "betaalde", jij: "betaalde", hij: "betaalde" },
    pastParticiple: "betaald",
    category: "regular",
  },
  {
    infinitive: "verdienen",
    english: "to earn",
    present: { ik: "verdien", jij: "verdient", hij: "verdient" },
    past: { ik: "verdiende", jij: "verdiende", hij: "verdiende" },
    pastParticiple: "verdiend",
    category: "regular",
  },
  {
    infinitive: "sparen",
    english: "to save (money)",
    present: { ik: "spaar", jij: "spaart", hij: "spaart" },
    past: { ik: "spaarde", jij: "spaarde", hij: "spaarde" },
    pastParticiple: "gespaard",
    category: "regular",
  },
  {
    infinitive: "uitgeven",
    english: "to spend",
    present: { ik: "geef uit", jij: "geeft uit", hij: "geeft uit" },
    past: { ik: "gaf uit", jij: "gaf uit", hij: "gaf uit" },
    pastParticiple: "uitgegeven",
    category: "irregular",
  },
  {
    infinitive: "lenen",
    english: "to borrow/lend",
    present: { ik: "leen", jij: "leent", hij: "leent" },
    past: { ik: "leende", jij: "leende", hij: "leende" },
    pastParticiple: "geleend",
    category: "regular",
  },
  {
    infinitive: "verkopen",
    english: "to sell",
    present: { ik: "verkoop", jij: "verkoopt", hij: "verkoopt" },
    past: { ik: "verkocht", jij: "verkocht", hij: "verkocht" },
    pastParticiple: "verkocht",
    category: "irregular",
  },
  {
    infinitive: "bouwen",
    english: "to build",
    present: { ik: "bouw", jij: "bouwt", hij: "bouwt" },
    past: { ik: "bouwde", jij: "bouwde", hij: "bouwde" },
    pastParticiple: "gebouwd",
    category: "regular",
  },
  {
    infinitive: "breken",
    english: "to break",
    present: { ik: "breek", jij: "breekt", hij: "breekt" },
    past: { ik: "brak", jij: "brak", hij: "brak" },
    pastParticiple: "gebroken",
    category: "irregular",
  },
  {
    infinitive: "repareren",
    english: "to repair",
    present: { ik: "repareer", jij: "repareert", hij: "repareert" },
    past: { ik: "repareerde", jij: "repareerde", hij: "repareerde" },
    pastParticiple: "gerepareerd",
    category: "regular",
  },
  {
    infinitive: "veranderen",
    english: "to change",
    present: { ik: "verander", jij: "verandert", hij: "verandert" },
    past: { ik: "veranderde", jij: "veranderde", hij: "veranderde" },
    pastParticiple: "veranderd",
    category: "regular",
  },
  {
    infinitive: "groeien",
    english: "to grow",
    present: { ik: "groei", jij: "groeit", hij: "groeit" },
    past: { ik: "groeide", jij: "groeide", hij: "groeide" },
    pastParticiple: "gegroeid",
    category: "regular",
  },
  {
    infinitive: "sterven",
    english: "to die",
    present: { ik: "sterf", jij: "sterft", hij: "sterft" },
    past: { ik: "stierf", jij: "stierf", hij: "stierf" },
    pastParticiple: "gestorven",
    category: "irregular",
  },
  {
    infinitive: "leven",
    english: "to live (be alive)",
    present: { ik: "leef", jij: "leeft", hij: "leeft" },
    past: { ik: "leefde", jij: "leefde", hij: "leefde" },
    pastParticiple: "geleefd",
    category: "regular",
  },
  {
    infinitive: "geboren worden",
    english: "to be born",
    present: { ik: "word geboren", jij: "wordt geboren", hij: "wordt geboren" },
    past: { ik: "werd geboren", jij: "werd geboren", hij: "werd geboren" },
    pastParticiple: "geboren",
    category: "irregular",
  },
  {
    infinitive: "trouwen",
    english: "to marry",
    present: { ik: "trouw", jij: "trouwt", hij: "trouwt" },
    past: { ik: "trouwde", jij: "trouwde", hij: "trouwde" },
    pastParticiple: "getrouwd",
    category: "regular",
  },
  {
    infinitive: "scheiden",
    english: "to divorce",
    present: { ik: "scheid", jij: "scheidt", hij: "scheidt" },
    past: { ik: "scheidde", jij: "scheidde", hij: "scheidde" },
    pastParticiple: "gescheiden",
    category: "regular",
  },
  {
    infinitive: "houden van",
    english: "to love",
    present: { ik: "houd van", jij: "houdt van", hij: "houdt van" },
    past: { ik: "hield van", jij: "hield van", hij: "hield van" },
    pastParticiple: "gehouden van",
    category: "irregular",
  },
  {
    infinitive: "haten",
    english: "to hate",
    present: { ik: "haat", jij: "haat", hij: "haat" },
    past: { ik: "haatte", jij: "haatte", hij: "haatte" },
    pastParticiple: "gehaat",
    category: "regular",
  },
  {
    infinitive: "missen",
    english: "to miss",
    present: { ik: "mis", jij: "mist", hij: "mist" },
    past: { ik: "miste", jij: "miste", hij: "miste" },
    pastParticiple: "gemist",
    category: "regular",
  },
  {
    infinitive: "ontmoeten",
    english: "to meet",
    present: { ik: "ontmoet", jij: "ontmoet", hij: "ontmoet" },
    past: { ik: "ontmoette", jij: "ontmoette", hij: "ontmoette" },
    pastParticiple: "ontmoet",
    category: "regular",
  },
  {
    infinitive: "bezoeken",
    english: "to visit",
    present: { ik: "bezoek", jij: "bezoekt", hij: "bezoekt" },
    past: { ik: "bezocht", jij: "bezocht", hij: "bezocht" },
    pastParticiple: "bezocht",
    category: "irregular",
  },
  {
    infinitive: "uitnodigen",
    english: "to invite",
    present: { ik: "nodig uit", jij: "nodigt uit", hij: "nodigt uit" },
    past: { ik: "nodigde uit", jij: "nodigde uit", hij: "nodigde uit" },
    pastParticiple: "uitgenodigd",
    category: "regular",
  },
  {
    infinitive: "weggaan",
    english: "to leave",
    present: { ik: "ga weg", jij: "gaat weg", hij: "gaat weg" },
    past: { ik: "ging weg", jij: "ging weg", hij: "ging weg" },
    pastParticiple: "weggegaan",
    category: "irregular",
  },
  {
    infinitive: "aankomen",
    english: "to arrive",
    present: { ik: "kom aan", jij: "komt aan", hij: "komt aan" },
    past: { ik: "kwam aan", jij: "kwam aan", hij: "kwam aan" },
    pastParticiple: "aangekomen",
    category: "irregular",
  },
  {
    infinitive: "reizen",
    english: "to travel",
    present: { ik: "reis", jij: "reist", hij: "reist" },
    past: { ik: "reisde", jij: "reisde", hij: "reisde" },
    pastParticiple: "gereisd",
    category: "regular",
  },
  {
    infinitive: "vallen",
    english: "to fall",
    present: { ik: "val", jij: "valt", hij: "valt" },
    past: { ik: "viel", jij: "viel", hij: "viel" },
    pastParticiple: "gevallen",
    category: "irregular",
  },
  {
    infinitive: "klimmen",
    english: "to climb",
    present: { ik: "klim", jij: "klimt", hij: "klimt" },
    past: { ik: "klom", jij: "klom", hij: "klom" },
    pastParticiple: "geklommen",
    category: "irregular",
  },
  {
    infinitive: "springen",
    english: "to jump",
    present: { ik: "spring", jij: "springt", hij: "springt" },
    past: { ik: "sprong", jij: "sprong", hij: "sprong" },
    pastParticiple: "gesprongen",
    category: "irregular",
  },
  {
    infinitive: "rennen",
    english: "to run",
    present: { ik: "ren", jij: "rent", hij: "rent" },
    past: { ik: "rende", jij: "rende", hij: "rende" },
    pastParticiple: "gerend",
    category: "regular",
  },
  {
    infinitive: "zitten",
    english: "to sit",
    present: { ik: "zit", jij: "zit", hij: "zit" },
    past: { ik: "zat", jij: "zat", hij: "zat" },
    pastParticiple: "gezeten",
    category: "irregular",
  },
  {
    infinitive: "staan",
    english: "to stand",
    present: { ik: "sta", jij: "staat", hij: "staat" },
    past: { ik: "stond", jij: "stond", hij: "stond" },
    pastParticiple: "gestaan",
    category: "irregular",
  },
  {
    infinitive: "liggen",
    english: "to lie down",
    present: { ik: "lig", jij: "ligt", hij: "ligt" },
    past: { ik: "lag", jij: "lag", hij: "lag" },
    pastParticiple: "gelegen",
    category: "irregular",
  },
  {
    infinitive: "wachten",
    english: "to wait",
    present: { ik: "wacht", jij: "wacht", hij: "wacht" },
    past: { ik: "wachtte", jij: "wachtte", hij: "wachtte" },
    pastParticiple: "gewacht",
    category: "regular",
  },
  {
    infinitive: "blijven",
    english: "to stay/remain",
    present: { ik: "blijf", jij: "blijft", hij: "blijft" },
    past: { ik: "bleef", jij: "bleef", hij: "bleef" },
    pastParticiple: "gebleven",
    category: "irregular",
  },
  {
    infinitive: "worden",
    english: "to become",
    present: { ik: "word", jij: "wordt", hij: "wordt" },
    past: { ik: "werd", jij: "werd", hij: "werd" },
    pastParticiple: "geworden",
    category: "irregular",
  },
  {
    infinitive: "gebeuren",
    english: "to happen",
    present: { ik: "gebeur", jij: "gebeurt", hij: "gebeurt" },
    past: { ik: "gebeurde", jij: "gebeurde", hij: "gebeurde" },
    pastParticiple: "gebeurd",
    category: "regular",
  },
  {
    infinitive: "bestaan",
    english: "to exist",
    present: { ik: "besta", jij: "bestaat", hij: "bestaat" },
    past: { ik: "bestond", jij: "bestond", hij: "bestond" },
    pastParticiple: "bestaan",
    category: "irregular",
  },
  {
    infinitive: "betekenen",
    english: "to mean",
    present: { ik: "beteken", jij: "betekent", hij: "betekent" },
    past: { ik: "betekende", jij: "betekende", hij: "betekende" },
    pastParticiple: "betekend",
    category: "regular",
  },
  {
    infinitive: "lijken",
    english: "to seem/appear",
    present: { ik: "lijk", jij: "lijkt", hij: "lijkt" },
    past: { ik: "leek", jij: "leek", hij: "leek" },
    pastParticiple: "geleken",
    category: "irregular",
  },
  {
    infinitive: "voorkomen",
    english: "to prevent/occur",
    present: { ik: "kom voor", jij: "komt voor", hij: "komt voor" },
    past: { ik: "kwam voor", jij: "kwam voor", hij: "kwam voor" },
    pastParticiple: "voorgekomen",
    category: "irregular",
  },
  {
    infinitive: "bereiken",
    english: "to reach/achieve",
    present: { ik: "bereik", jij: "bereikt", hij: "bereikt" },
    past: { ik: "bereikte", jij: "bereikte", hij: "bereikte" },
    pastParticiple: "bereikt",
    category: "regular",
  },
  {
    infinitive: "proberen",
    english: "to try",
    present: { ik: "probeer", jij: "probeert", hij: "probeert" },
    past: { ik: "probeerde", jij: "probeerde", hij: "probeerde" },
    pastParticiple: "geprobeerd",
    category: "regular",
  },
  {
    infinitive: "slagen",
    english: "to succeed",
    present: { ik: "slaag", jij: "slaagt", hij: "slaagt" },
    past: { ik: "slaagde", jij: "slaagde", hij: "slaagde" },
    pastParticiple: "geslaagd",
    category: "regular",
  },
  {
    infinitive: "falen",
    english: "to fail",
    present: { ik: "faal", jij: "faalt", hij: "faalt" },
    past: { ik: "faalde", jij: "faalde", hij: "faalde" },
    pastParticiple: "gefaald",
    category: "regular",
  },
  {
    infinitive: "kiezen",
    english: "to choose",
    present: { ik: "kies", jij: "kiest", hij: "kiest" },
    past: { ik: "koos", jij: "koos", hij: "koos" },
    pastParticiple: "gekozen",
    category: "irregular",
  },
  {
    infinitive: "beslissen",
    english: "to decide",
    present: { ik: "beslis", jij: "beslist", hij: "beslist" },
    past: { ik: "besliste", jij: "besliste", hij: "besliste" },
    pastParticiple: "beslist",
    category: "regular",
  },
  {
    infinitive: "plannen",
    english: "to plan",
    present: { ik: "plan", jij: "plant", hij: "plant" },
    past: { ik: "plande", jij: "plande", hij: "plande" },
    pastParticiple: "gepland",
    category: "regular",
  },
  {
    infinitive: "voorbereiden",
    english: "to prepare",
    present: { ik: "bereid voor", jij: "bereidt voor", hij: "bereidt voor" },
    past: { ik: "bereidde voor", jij: "bereidde voor", hij: "bereidde voor" },
    pastParticiple: "voorbereid",
    category: "regular",
  },
  {
    infinitive: "organiseren",
    english: "to organize",
    present: { ik: "organiseer", jij: "organiseert", hij: "organiseert" },
    past: { ik: "organiseerde", jij: "organiseerde", hij: "organiseerde" },
    pastParticiple: "georganiseerd",
    category: "regular",
  },
  {
    infinitive: "regelen",
    english: "to arrange",
    present: { ik: "regel", jij: "regelt", hij: "regelt" },
    past: { ik: "regelde", jij: "regelde", hij: "regelde" },
    pastParticiple: "geregeld",
    category: "regular",
  },
  {
    infinitive: "controleren",
    english: "to control/check",
    present: { ik: "controleer", jij: "controleert", hij: "controleert" },
    past: { ik: "controleerde", jij: "controleerde", hij: "controleerde" },
    pastParticiple: "gecontroleerd",
    category: "regular",
  },
  {
    infinitive: "leiden",
    english: "to lead",
    present: { ik: "leid", jij: "leidt", hij: "leidt" },
    past: { ik: "leidde", jij: "leidde", hij: "leidde" },
    pastParticiple: "geleid",
    category: "regular",
  },
  {
    infinitive: "volgen",
    english: "to follow",
    present: { ik: "volg", jij: "volgt", hij: "volgt" },
    past: { ik: "volgde", jij: "volgde", hij: "volgde" },
    pastParticiple: "gevolgd",
    category: "regular",
  },
  {
    infinitive: "begeleiden",
    english: "to guide/accompany",
    present: { ik: "begeleid", jij: "begeleidt", hij: "begeleidt" },
    past: { ik: "begeleidde", jij: "begeleidde", hij: "begeleidde" },
    pastParticiple: "begeleid",
    category: "regular",
  },
  {
    infinitive: "onderwijzen",
    english: "to teach",
    present: { ik: "onderwijs", jij: "onderwijst", hij: "onderwijst" },
    past: { ik: "onderwees", jij: "onderwees", hij: "onderwees" },
    pastParticiple: "onderwezen",
    category: "irregular",
  },
  {
    infinitive: "trainen",
    english: "to train",
    present: { ik: "train", jij: "traint", hij: "traint" },
    past: { ik: "trainde", jij: "trainde", hij: "trainde" },
    pastParticiple: "getraind",
    category: "regular",
  },
  {
    infinitive: "oefenen",
    english: "to practice",
    present: { ik: "oefen", jij: "oefent", hij: "oefent" },
    past: { ik: "oefende", jij: "oefende", hij: "oefende" },
    pastParticiple: "geoefend",
    category: "regular",
  },
  {
    infinitive: "herhalen",
    english: "to repeat",
    present: { ik: "herhaal", jij: "herhaalt", hij: "herhaalt" },
    past: { ik: "herhaalde", jij: "herhaalde", hij: "herhaalde" },
    pastParticiple: "herhaald",
    category: "regular",
  },
  {
    infinitive: "verbeteren",
    english: "to improve",
    present: { ik: "verbeter", jij: "verbetert", hij: "verbetert" },
    past: { ik: "verbeterde", jij: "verbeterde", hij: "verbeterde" },
    pastParticiple: "verbeterd",
    category: "regular",
  },
  {
    infinitive: "ontwikkelen",
    english: "to develop",
    present: { ik: "ontwikkel", jij: "ontwikkelt", hij: "ontwikkelt" },
    past: { ik: "ontwikkelde", jij: "ontwikkelde", hij: "ontwikkelde" },
    pastParticiple: "ontwikkeld",
    category: "regular",
  },
  {
    infinitive: "creëren",
    english: "to create",
    present: { ik: "creëer", jij: "creëert", hij: "creëert" },
    past: { ik: "creëerde", jij: "creëerde", hij: "creëerde" },
    pastParticiple: "gecreëerd",
    category: "regular",
  },
  {
    infinitive: "ontwerpen",
    english: "to design",
    present: { ik: "ontwerp", jij: "ontwerpt", hij: "ontwerpt" },
    past: { ik: "ontwierp", jij: "ontwierp", hij: "ontwierp" },
    pastParticiple: "ontworpen",
    category: "irregular",
  },
  {
    infinitive: "tekenen",
    english: "to draw",
    present: { ik: "teken", jij: "tekent", hij: "tekent" },
    past: { ik: "tekende", jij: "tekende", hij: "tekende" },
    pastParticiple: "getekend",
    category: "regular",
  },
  {
    infinitive: "schilderen",
    english: "to paint",
    present: { ik: "schilder", jij: "schildert", hij: "schildert" },
    past: { ik: "schilderde", jij: "schilderde", hij: "schilderde" },
    pastParticiple: "geschilderd",
    category: "regular",
  },
  {
    infinitive: "fotograferen",
    english: "to photograph",
    present: { ik: "fotografeer", jij: "fotografeert", hij: "fotografeert" },
    past: { ik: "fotografeerde", jij: "fotografeerde", hij: "fotografeerde" },
    pastParticiple: "gefotografeerd",
    category: "regular",
  },
  {
    infinitive: "filmen",
    english: "to film",
    present: { ik: "film", jij: "filmt", hij: "filmt" },
    past: { ik: "filmde", jij: "filmde", hij: "filmde" },
    pastParticiple: "gefilmd",
    category: "regular",
  },
  {
    infinitive: "bewerken",
    english: "to edit",
    present: { ik: "bewerk", jij: "bewerkt", hij: "bewerkt" },
    past: { ik: "bewerkte", jij: "bewerkte", hij: "bewerkte" },
    pastParticiple: "bewerkt",
    category: "regular",
  },
  {
    infinitive: "publiceren",
    english: "to publish",
    present: { ik: "publiceer", jij: "publiceert", hij: "publiceert" },
    past: { ik: "publiceerde", jij: "publiceerde", hij: "publiceerde" },
    pastParticiple: "gepubliceerd",
    category: "regular",
  },
  {
    infinitive: "delen",
    english: "to share",
    present: { ik: "deel", jij: "deelt", hij: "deelt" },
    past: { ik: "deelde", jij: "deelde", hij: "deelde" },
    pastParticiple: "gedeeld",
    category: "regular",
  },
  {
    infinitive: "verzamelen",
    english: "to collect",
    present: { ik: "verzamel", jij: "verzamelt", hij: "verzamelt" },
    past: { ik: "verzamelde", jij: "verzamelde", hij: "verzamelde" },
    pastParticiple: "verzameld",
    category: "regular",
  },
  {
    infinitive: "sorteren",
    english: "to sort",
    present: { ik: "sorteer", jij: "sorteert", hij: "sorteert" },
    past: { ik: "sorteerde", jij: "sorteerde", hij: "sorteerde" },
    pastParticiple: "gesorteerd",
    category: "regular",
  },
  {
    infinitive: "ordenen",
    english: "to organize/order",
    present: { ik: "orden", jij: "ordent", hij: "ordent" },
    past: { ik: "ordende", jij: "ordende", hij: "ordende" },
    pastParticiple: "geordend",
    category: "regular",
  },
  {
    infinitive: "bewaren",
    english: "to keep/store",
    present: { ik: "bewaar", jij: "bewaart", hij: "bewaart" },
    past: { ik: "bewaarde", jij: "bewaarde", hij: "bewaarde" },
    pastParticiple: "bewaard",
    category: "regular",
  },
  {
    infinitive: "weggooien",
    english: "to throw away",
    present: { ik: "gooi weg", jij: "gooit weg", hij: "gooit weg" },
    past: { ik: "gooide weg", jij: "gooide weg", hij: "gooide weg" },
    pastParticiple: "weggegooid",
    category: "regular",
  },
  {
    infinitive: "recyclen",
    english: "to recycle",
    present: { ik: "recycle", jij: "recyclet", hij: "recyclet" },
    past: { ik: "recyclede", jij: "recyclede", hij: "recyclede" },
    pastParticiple: "gerecycled",
    category: "regular",
  },
  {
    infinitive: "beschermen",
    english: "to protect",
    present: { ik: "bescherm", jij: "beschermt", hij: "beschermt" },
    past: { ik: "beschermde", jij: "beschermde", hij: "beschermde" },
    pastParticiple: "beschermd",
    category: "regular",
  },
  {
    infinitive: "redden",
    english: "to save/rescue",
    present: { ik: "red", jij: "redt", hij: "redt" },
    past: { ik: "redde", jij: "redde", hij: "redde" },
    pastParticiple: "gered",
    category: "regular",
  },
  {
    infinitive: "aanvallen",
    english: "to attack",
    present: { ik: "val aan", jij: "valt aan", hij: "valt aan" },
    past: { ik: "viel aan", jij: "viel aan", hij: "viel aan" },
    pastParticiple: "aangevallen",
    category: "irregular",
  },
  {
    infinitive: "verdedigen",
    english: "to defend",
    present: { ik: "verdedig", jij: "verdedigt", hij: "verdedigt" },
    past: { ik: "verdedigde", jij: "verdedigde", hij: "verdedigde" },
    pastParticiple: "verdedigd",
    category: "regular",
  },
  {
    infinitive: "onderzoeken",
    english: "to investigate",
    present: { ik: "onderzoek", jij: "onderzoekt", hij: "onderzoekt" },
    past: { ik: "onderzocht", jij: "onderzocht", hij: "onderzocht" },
    pastParticiple: "onderzocht",
    category: "irregular",
  },
  {
    infinitive: "ontdekken",
    english: "to discover",
    present: { ik: "ontdek", jij: "ontdekt", hij: "ontdekt" },
    past: { ik: "ontdekte", jij: "ontdekte", hij: "ontdekte" },
    pastParticiple: "ontdekt",
    category: "regular",
  },
  {
    infinitive: "uitvinden",
    english: "to invent",
    present: { ik: "vind uit", jij: "vindt uit", hij: "vindt uit" },
    past: { ik: "vond uit", jij: "vond uit", hij: "vond uit" },
    pastParticiple: "uitgevonden",
    category: "irregular",
  },
  {
    infinitive: "experimenteren",
    english: "to experiment",
    present: { ik: "experimenteer", jij: "experimenteert", hij: "experimenteert" },
    past: { ik: "experimenteerde", jij: "experimenteerde", hij: "experimenteerde" },
    pastParticiple: "geëxperimenteerd",
    category: "regular",
  },
  {
    infinitive: "testen",
    english: "to test",
    present: { ik: "test", jij: "test", hij: "test" },
    past: { ik: "testte", jij: "testte", hij: "testte" },
    pastParticiple: "getest",
    category: "regular",
  },
  {
    infinitive: "meten",
    english: "to measure",
    present: { ik: "meet", jij: "meet", hij: "meet" },
    past: { ik: "mat", jij: "mat", hij: "mat" },
    pastParticiple: "gemeten",
    category: "irregular",
  },
  {
    infinitive: "wegen",
    english: "to weigh",
    present: { ik: "weeg", jij: "weegt", hij: "weegt" },
    past: { ik: "woog", jij: "woog", hij: "woog" },
    pastParticiple: "gewogen",
    category: "irregular",
  },
  {
    infinitive: "tellen",
    english: "to count",
    present: { ik: "tel", jij: "telt", hij: "telt" },
    past: { ik: "telde", jij: "telde", hij: "telde" },
    pastParticiple: "geteld",
    category: "regular",
  },
  {
    infinitive: "rekenen",
    english: "to calculate",
    present: { ik: "reken", jij: "rekent", hij: "rekent" },
    past: { ik: "rekende", jij: "rekende", hij: "rekende" },
    pastParticiple: "gerekend",
    category: "regular",
  },
  {
    infinitive: "vergelijken",
    english: "to compare",
    present: { ik: "vergelijk", jij: "vergelijkt", hij: "vergelijkt" },
    past: { ik: "vergeleek", jij: "vergeleek", hij: "vergeleek" },
    pastParticiple: "vergeleken",
    category: "irregular",
  },
  {
    infinitive: "analyseren",
    english: "to analyze",
    present: { ik: "analyseer", jij: "analyseert", hij: "analyseert" },
    past: { ik: "analyseerde", jij: "analyseerde", hij: "analyseerde" },
    pastParticiple: "geanalyseerd",
    category: "regular",
  },
  {
    infinitive: "evalueren",
    english: "to evaluate",
    present: { ik: "evalueer", jij: "evalueert", hij: "evalueert" },
    past: { ik: "evalueerde", jij: "evalueerde", hij: "evalueerde" },
    pastParticiple: "geëvalueerd",
    category: "regular",
  },
  {
    infinitive: "beoordelen",
    english: "to judge/assess",
    present: { ik: "beoordeel", jij: "beoordeelt", hij: "beoordeelt" },
    past: { ik: "beoordeelde", jij: "beoordeelde", hij: "beoordeelde" },
    pastParticiple: "beoordeeld",
    category: "regular",
  },
  {
    infinitive: "kritiseren",
    english: "to criticize",
    present: { ik: "kritiseer", jij: "kritiseert", hij: "kritiseert" },
    past: { ik: "kritiseerde", jij: "kritiseerde", hij: "kritiseerde" },
    pastParticiple: "gekritiseerd",
    category: "regular",
  },
  {
    infinitive: "complimenteren",
    english: "to compliment",
    present: { ik: "complimenteer", jij: "complimenteert", hij: "complimenteert" },
    past: { ik: "complimenteerde", jij: "complimenteerde", hij: "complimenteerde" },
    pastParticiple: "gecomplimenteerd",
    category: "regular",
  },
  {
    infinitive: "waarderen",
    english: "to appreciate",
    present: { ik: "waardeer", jij: "waardeert", hij: "waardeert" },
    past: { ik: "waardeerde", jij: "waardeerde", hij: "waardeerde" },
    pastParticiple: "gewaardeerd",
    category: "regular",
  },
  {
    infinitive: "respecteren",
    english: "to respect",
    present: { ik: "respecteer", jij: "respecteert", hij: "respecteert" },
    past: { ik: "respecteerde", jij: "respecteerde", hij: "respecteerde" },
    pastParticiple: "gerespecteerd",
    category: "regular",
  },
  {
    infinitive: "bewonderen",
    english: "to admire",
    present: { ik: "bewonder", jij: "bewondert", hij: "bewondert" },
    past: { ik: "bewonderde", jij: "bewonderde", hij: "bewonderde" },
    pastParticiple: "bewonderd",
    category: "regular",
  },
  {
    infinitive: "jaloezie",
    english: "to envy",
    present: { ik: "benijd", jij: "benijdt", hij: "benijdt" },
    past: { ik: "benijdde", jij: "benijdde", hij: "benijdde" },
    pastParticiple: "benijd",
    category: "regular",
  },
  {
    infinitive: "vertrouwen",
    english: "to trust",
    present: { ik: "vertrouw", jij: "vertrouwt", hij: "vertrouwt" },
    past: { ik: "vertrouwde", jij: "vertrouwde", hij: "vertrouwde" },
    pastParticiple: "vertrouwd",
    category: "regular",
  },
  {
    infinitive: "twijfelen",
    english: "to doubt",
    present: { ik: "twijfel", jij: "twijfelt", hij: "twijfelt" },
    past: { ik: "twijfelde", jij: "twijfelde", hij: "twijfelde" },
    pastParticiple: "getwijfeld",
    category: "regular",
  },
  {
    infinitive: "vrezen",
    english: "to fear",
    present: { ik: "vrees", jij: "vreest", hij: "vreest" },
    past: { ik: "vreesde", jij: "vreesde", hij: "vreesde" },
    pastParticiple: "gevreesd",
    category: "regular",
  },
  {
    infinitive: "schrikken",
    english: "to be startled",
    present: { ik: "schrik", jij: "schrikt", hij: "schrikt" },
    past: { ik: "schrok", jij: "schrok", hij: "schrok" },
    pastParticiple: "geschrokken",
    category: "irregular",
  },
  {
    infinitive: "bangen",
    english: "to worry",
    present: { ik: "bang", jij: "bangt", hij: "bangt" },
    past: { ik: "bangde", jij: "bangde", hij: "bangde" },
    pastParticiple: "gebangd",
    category: "regular",
  },
  {
    infinitive: "ontspannen",
    english: "to relax",
    present: { ik: "ontspan", jij: "ontspant", hij: "ontspant" },
    past: { ik: "ontspande", jij: "ontspande", hij: "ontspande" },
    pastParticiple: "ontspannen",
    category: "regular",
  },
  {
    infinitive: "genieten",
    english: "to enjoy",
    present: { ik: "geniet", jij: "geniet", hij: "geniet" },
    past: { ik: "genoot", jij: "genoot", hij: "genoot" },
    pastParticiple: "genoten",
    category: "irregular",
  },
  {
    infinitive: "vervelen",
    english: "to be bored",
    present: { ik: "verveel", jij: "verveelt", hij: "verveelt" },
    past: { ik: "verveelde", jij: "verveelde", hij: "verveelde" },
    pastParticiple: "verveeld",
    category: "regular",
  },
  {
    infinitive: "interesseren",
    english: "to interest",
    present: { ik: "interesseer", jij: "interesseert", hij: "interesseert" },
    past: { ik: "interesseerde", jij: "interesseerde", hij: "interesseerde" },
    pastParticiple: "geïnteresseerd",
    category: "regular",
  },
  {
    infinitive: "fascineren",
    english: "to fascinate",
    present: { ik: "fascineer", jij: "fascineert", hij: "fascineert" },
    past: { ik: "fascineerde", jij: "fascineerde", hij: "fascineerde" },
    pastParticiple: "gefascineerd",
    category: "regular",
  },
  {
    infinitive: "verbazen",
    english: "to amaze",
    present: { ik: "verbaas", jij: "verbaast", hij: "verbaast" },
    past: { ik: "verbaasde", jij: "verbaasde", hij: "verbaasde" },
    pastParticiple: "verbaasd",
    category: "regular",
  },
  {
    infinitive: "verrassen",
    english: "to surprise",
    present: { ik: "verras", jij: "verrast", hij: "verrast" },
    past: { ik: "verraste", jij: "verraste", hij: "verraste" },
    pastParticiple: "verrast",
    category: "regular",
  },
  {
    infinitive: "schokken",
    english: "to shock",
    present: { ik: "schok", jij: "schokt", hij: "schokt" },
    past: { ik: "schokte", jij: "schokte", hij: "schokte" },
    pastParticiple: "geschokt",
    category: "regular",
  },
  {
    infinitive: "teleurstellen",
    english: "to disappoint",
    present: { ik: "stel teleur", jij: "stelt teleur", hij: "stelt teleur" },
    past: { ik: "stelde teleur", jij: "stelde teleur", hij: "stelde teleur" },
    pastParticiple: "teleurgesteld",
    category: "regular",
  },
  {
    infinitive: "ergeren",
    english: "to annoy",
    present: { ik: "erger", jij: "ergert", hij: "ergert" },
    past: { ik: "ergerde", jij: "ergerde", hij: "ergerde" },
    pastParticiple: "geërgerd",
    category: "regular",
  },
  {
    infinitive: "irriteren",
    english: "to irritate",
    present: { ik: "irriteer", jij: "irriteert", hij: "irriteert" },
    past: { ik: "irriteerde", jij: "irriteerde", hij: "irriteerde" },
    pastParticiple: "geïrriteerd",
    category: "regular",
  },
  {
    infinitive: "kalmeren",
    english: "to calm down",
    present: { ik: "kalmeer", jij: "kalmeert", hij: "kalmeert" },
    past: { ik: "kalmeerde", jij: "kalmeerde", hij: "kalmeerde" },
    pastParticiple: "gekalmeerd",
    category: "regular",
  },
  {
    infinitive: "troosten",
    english: "to comfort",
    present: { ik: "troost", jij: "troost", hij: "troost" },
    past: { ik: "troostte", jij: "troostte", hij: "troostte" },
    pastParticiple: "getroost",
    category: "regular",
  },
  {
    infinitive: "steunen",
    english: "to support",
    present: { ik: "steun", jij: "steunt", hij: "steunt" },
    past: { ik: "steunde", jij: "steunde", hij: "steunde" },
    pastParticiple: "gesteund",
    category: "regular",
  },
  {
    infinitive: "aanmoedigen",
    english: "to encourage",
    present: { ik: "moedig aan", jij: "moedigt aan", hij: "moedigt aan" },
    past: { ik: "moedigde aan", jij: "moedigde aan", hij: "moedigde aan" },
    pastParticiple: "aangemoedigd",
    category: "regular",
  },
  {
    infinitive: "motiveren",
    english: "to motivate",
    present: { ik: "motiveer", jij: "motiveert", hij: "motiveert" },
    past: { ik: "motiveerde", jij: "motiveerde", hij: "motiveerde" },
    pastParticiple: "gemotiveerd",
    category: "regular",
  },
  {
    infinitive: "inspireren",
    english: "to inspire",
    present: { ik: "inspireer", jij: "inspireert", hij: "inspireert" },
    past: { ik: "inspireerde", jij: "inspireerde", hij: "inspireerde" },
    pastParticiple: "geïnspireerd",
    category: "regular",
  },
  {
    infinitive: "beïnvloeden",
    english: "to influence",
    present: { ik: "beïnvloed", jij: "beïnvloedt", hij: "beïnvloedt" },
    past: { ik: "beïnvloedde", jij: "beïnvloedde", hij: "beïnvloedde" },
    pastParticiple: "beïnvloed",
    category: "regular",
  },
  {
    infinitive: "overtuigen",
    english: "to convince",
    present: { ik: "overtuig", jij: "overtuigt", hij: "overtuigt" },
    past: { ik: "overtuigde", jij: "overtuigde", hij: "overtuigde" },
    pastParticiple: "overtuigd",
    category: "regular",
  },
  {
    infinitive: "discussiëren",
    english: "to discuss",
    present: { ik: "discussieer", jij: "discussieert", hij: "discussieert" },
    past: { ik: "discussieerde", jij: "discussieerde", hij: "discussieerde" },
    pastParticiple: "gediscussieerd",
    category: "regular",
  },
  {
    infinitive: "debatteren",
    english: "to debate",
    present: { ik: "debatteer", jij: "debatteert", hij: "debatteerde" },
    past: { ik: "debatteerde", jij: "debatteerde", hij: "debatteerde" },
    pastParticiple: "gedebatteerd",
    category: "regular",
  },
  {
    infinitive: "argumenteren",
    english: "to argue",
    present: { ik: "argumenteer", jij: "argumenteert", hij: "argumenteert" },
    past: { ik: "argumenteerde", jij: "argumenteerde", hij: "argumenteerde" },
    pastParticiple: "geargumenteerd",
    category: "regular",
  },
  {
    infinitive: "ruziën",
    english: "to quarrel",
    present: { ik: "ruzie", jij: "ruziet", hij: "ruziet" },
    past: { ik: "ruziede", jij: "ruziede", hij: "ruziede" },
    pastParticiple: "geruzied",
    category: "regular",
  },
  {
    infinitive: "vechten",
    english: "to fight",
    present: { ik: "vecht", jij: "vecht", hij: "vecht" },
    past: { ik: "vocht", jij: "vocht", hij: "vocht" },
    pastParticiple: "gevochten",
    category: "irregular",
  },
  {
    infinitive: "verzoenen",
    english: "to reconcile",
    present: { ik: "verzoen", jij: "verzoent", hij: "verzoent" },
    past: { ik: "verzoende", jij: "verzoende", hij: "verzoende" },
    pastParticiple: "verzoend",
    category: "regular",
  },
  {
    infinitive: "vergeven",
    english: "to forgive",
    present: { ik: "vergeef", jij: "vergeeft", hij: "vergeeft" },
    past: { ik: "vergaf", jij: "vergaf", hij: "vergaf" },
    pastParticiple: "vergeven",
    category: "irregular",
  },
  {
    infinitive: "verontschuldigen",
    english: "to apologize",
    present: { ik: "verontschuldig", jij: "verontschuldigt", hij: "verontschuldigt" },
    past: { ik: "verontschuldigde", jij: "verontschuldigde", hij: "verontschuldigde" },
    pastParticiple: "verontschuldigd",
    category: "regular",
  },
  {
    infinitive: "bedanken",
    english: "to thank",
    present: { ik: "bedank", jij: "bedankt", hij: "bedankt" },
    past: { ik: "bedankte", jij: "bedankte", hij: "bedankte" },
    pastParticiple: "bedankt",
    category: "regular",
  },
  {
    infinitive: "feliciteren",
    english: "to congratulate",
    present: { ik: "feliciteer", jij: "feliciteert", hij: "feliciteert" },
    past: { ik: "feliciteerde", jij: "feliciteerde", hij: "feliciteerde" },
    pastParticiple: "gefeliciteerd",
    category: "regular",
  },
  {
    infinitive: "vieren",
    english: "to celebrate",
    present: { ik: "vier", jij: "viert", hij: "viert" },
    past: { ik: "vierde", jij: "vierde", hij: "vierde" },
    pastParticiple: "gevierd",
    category: "regular",
  },
  {
    infinitive: "feesten",
    english: "to party",
    present: { ik: "feest", jij: "feest", hij: "feest" },
    past: { ik: "feestte", jij: "feestte", hij: "feestte" },
    pastParticiple: "gefeest",
    category: "regular",
  },
  {
    infinitive: "entertainen",
    english: "to entertain",
    present: { ik: "entertain", jij: "entertaint", hij: "entertaint" },
    past: { ik: "entertainde", jij: "entertainde", hij: "entertainde" },
    pastParticiple: "geëntertaind",
    category: "regular",
  },
  {
    infinitive: "vermaken",
    english: "to amuse",
    present: { ik: "vermaak", jij: "vermaakt", hij: "vermaakt" },
    past: { ik: "vermaakte", jij: "vermaakte", hij: "vermaakte" },
    pastParticiple: "vermaakt",
    category: "regular",
  },
  {
    infinitive: "grappen",
    english: "to joke",
    present: { ik: "grap", jij: "grapt", hij: "grapt" },
    past: { ik: "grapte", jij: "grapte", hij: "grapte" },
    pastParticiple: "gegrapt",
    category: "regular",
  },
  {
    infinitive: "plagen",
    english: "to tease",
    present: { ik: "plaag", jij: "plaagt", hij: "plaagt" },
    past: { ik: "plaagde", jij: "plaagde", hij: "plaagde" },
    pastParticiple: "geplaagd",
    category: "regular",
  },
  {
    infinitive: "flirten",
    english: "to flirt",
    present: { ik: "flirt", jij: "flirt", hij: "flirt" },
    past: { ik: "flirtte", jij: "flirtte", hij: "flirtte" },
    pastParticiple: "geflirt",
    category: "regular",
  },
  {
    infinitive: "daten",
    english: "to date",
    present: { ik: "date", jij: "datet", hij: "datet" },
    past: { ik: "datete", jij: "datete", hij: "datete" },
    pastParticiple: "gedatet",
    category: "regular",
  },
  {
    infinitive: "kussen",
    english: "to kiss",
    present: { ik: "kus", jij: "kust", hij: "kust" },
    past: { ik: "kuste", jij: "kuste", hij: "kuste" },
    pastParticiple: "gekust",
    category: "regular",
  },
  {
    infinitive: "knuffelen",
    english: "to hug",
    present: { ik: "knuffel", jij: "knuffelt", hij: "knuffelt" },
    past: { ik: "knuffelde", jij: "knuffelde", hij: "knuffelde" },
    pastParticiple: "geknuffeld",
    category: "regular",
  },
]

type ExerciseType = "present" | "past" | "participle"
type Pronoun = "ik" | "jij" | "hij"

interface Exercise {
  verb: Verb
  type: ExerciseType
  pronoun?: Pronoun
  correctAnswer: string
  userAnswer?: string
  isCorrect?: boolean
}

export function VerbLearningApp() {
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null)
  const [score, setScore] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<"all" | "regular" | "irregular">("all")

  const generateExercise = (): Exercise => {
    const filteredVerbs =
      selectedCategory === "all" ? dutchVerbs : dutchVerbs.filter((verb) => verb.category === selectedCategory)

    const verb = filteredVerbs[Math.floor(Math.random() * filteredVerbs.length)]
    const exerciseTypes: ExerciseType[] = ["present", "past", "participle"]
    const type = exerciseTypes[Math.floor(Math.random() * exerciseTypes.length)]

    let correctAnswer: string
    let pronoun: Pronoun | undefined

    if (type === "participle") {
      correctAnswer = verb.pastParticiple
    } else {
      const pronouns: Pronoun[] = ["ik", "jij", "hij"]
      pronoun = pronouns[Math.floor(Math.random() * pronouns.length)]
      correctAnswer = type === "present" ? verb.present[pronoun] : verb.past[pronoun]
    }

    return { verb, type, pronoun, correctAnswer }
  }

  const startNewExercise = () => {
    const exercise = generateExercise()
    setCurrentExercise(exercise)
    setShowResult(false)
  }

  const checkAnswer = (userAnswer: string) => {
    if (!currentExercise) return

    const isCorrect = userAnswer.toLowerCase().trim() === currentExercise.correctAnswer.toLowerCase()
    const updatedExercise = { ...currentExercise, userAnswer, isCorrect }

    setCurrentExercise(updatedExercise)
    setTotalQuestions((prev) => prev + 1)
    if (isCorrect) setScore((prev) => prev + 1)
    setShowResult(true)
  }

  const resetStats = () => {
    setScore(0)
    setTotalQuestions(0)
    setCurrentExercise(null)
    setShowResult(false)
  }

  const getExercisePrompt = (exercise: Exercise): string => {
    const { verb, type, pronoun } = exercise

    if (type === "participle") {
      return `What is the past participle of "${verb.infinitive}" (${verb.english})?`
    }

    const tenseLabel = type === "present" ? "present tense" : "past tense"
    return `Conjugate "${verb.infinitive}" (${verb.english}) in ${tenseLabel} for "${pronoun}"`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Dutch Verb Trainer</h1>
                <p className="text-sm text-muted-foreground">Master Dutch verbs with interactive exercises</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Score</div>
                <div className="text-lg font-semibold text-foreground">
                  {totalQuestions > 0 ? `${score}/${totalQuestions}` : "0/0"}
                </div>
              </div>
              {totalQuestions > 0 && (
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                  <div className="text-lg font-semibold text-primary">
                    {Math.round((score / totalQuestions) * 100)}%
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Category Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-balance">Choose Verb Category</CardTitle>
              <CardDescription>Select which type of verbs you'd like to practice</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 flex-wrap">
                <Button
                  variant={selectedCategory === "all" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("all")}
                >
                  All Verbs
                </Button>
                <Button
                  variant={selectedCategory === "regular" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("regular")}
                >
                  Regular Verbs
                </Button>
                <Button
                  variant={selectedCategory === "irregular" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("irregular")}
                >
                  Irregular Verbs
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          {totalQuestions > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">
                      {score} correct out of {totalQuestions}
                    </span>
                  </div>
                  <Progress value={(score / totalQuestions) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Exercise Area */}
          <Card className="min-h-[300px]">
            <CardContent className="pt-6">
              {!currentExercise ? (
                <div className="text-center space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-balance">Ready to Practice Dutch Verbs?</h2>
                    <p className="text-muted-foreground text-pretty">
                      Click the button below to start your first exercise. You'll be asked to conjugate verbs in
                      different tenses and forms.
                    </p>
                  </div>
                  <Button onClick={startNewExercise} size="lg" className="gap-2">
                    <BookOpen className="h-4 w-4" />
                    Start Exercise
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center space-y-4">
                    <Badge variant="secondary" className="text-sm">
                      {currentExercise.verb.category === "regular" ? "Regular Verb" : "Irregular Verb"}
                    </Badge>
                    <h2 className="text-xl font-semibold text-balance">{getExercisePrompt(currentExercise)}</h2>
                  </div>

                  {!showResult ? (
                    <ExerciseInput onSubmit={checkAnswer} />
                  ) : (
                    <ExerciseResult exercise={currentExercise} onNext={startNewExercise} />
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats and Actions */}
          {totalQuestions > 0 && (
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={resetStats} className="gap-2 bg-transparent">
                <RotateCcw className="h-4 w-4" />
                Reset Stats
              </Button>
              {score >= 5 && (
                <Badge variant="default" className="gap-2 px-4 py-2">
                  <Trophy className="h-4 w-4" />
                  Great job! Keep practicing!
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ExerciseInput({ onSubmit }: { onSubmit: (answer: string) => void }) {
  const [answer, setAnswer] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (answer.trim()) {
      onSubmit(answer.trim())
      setAnswer("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="max-w-md mx-auto">
        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer here..."
          className="w-full px-4 py-3 text-lg border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-ring text-center"
          autoFocus
        />
      </div>
      <div className="text-center">
        <Button type="submit" disabled={!answer.trim()} size="lg">
          Check Answer
        </Button>
      </div>
    </form>
  )
}

function ExerciseResult({ exercise, onNext }: { exercise: Exercise; onNext: () => void }) {
  const { isCorrect, userAnswer, correctAnswer, verb } = exercise

  return (
    <div className="space-y-6 text-center">
      <div
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${
          isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}
      >
        {isCorrect ? (
          <>
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Correct!</span>
          </>
        ) : (
          <>
            <XCircle className="h-5 w-5" />
            <span className="font-medium">Not quite right</span>
          </>
        )}
      </div>

      <div className="space-y-2">
        {!isCorrect && (
          <p className="text-muted-foreground">
            Your answer: <span className="font-medium text-foreground">"{userAnswer}"</span>
          </p>
        )}
        <p className="text-muted-foreground">
          Correct answer: <span className="font-medium text-foreground">"{correctAnswer}"</span>
        </p>
      </div>

      {/* Verb conjugation table */}
      <Card className="max-w-md mx-auto">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">
            {verb.infinitive} ({verb.english})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h4 className="font-medium text-sm text-muted-foreground mb-2">Present Tense</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <span>ik {verb.present.ik}</span>
              <span>jij {verb.present.jij}</span>
              <span>hij/zij {verb.present.hij}</span>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-sm text-muted-foreground mb-2">Past Tense</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <span>ik {verb.past.ik}</span>
              <span>jij {verb.past.jij}</span>
              <span>hij/zij {verb.past.hij}</span>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-sm text-muted-foreground mb-2">Past Participle</h4>
            <span className="text-sm">{verb.pastParticiple}</span>
          </div>
        </CardContent>
      </Card>

      <Button onClick={onNext} size="lg">
        Next Exercise
      </Button>
    </div>
  )
}

import csv, datetime as dt
from targets import T, ECARTEES
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from openpyxl.utils import get_column_letter

# ---------- Markdown des cibles ----------
def esc(s): return str(s).replace("|","/").replace("\n"," ")
sec = {"O":"A. Offres ouvertes (lues le 24/11/2026)","R":"B. Reprises : entreprises déjà contactées","S":"C. Nouvelles candidatures spontanées et réseau"}
md = ["---","type: doc",'title: "Cibles de la campagne du 25 novembre 2026 — Dakar"',"created: 2026-11-24","origin: ai","agent: claude","verified: false","---","",
"# Cibles de la campagne du 25 novembre 2026","",
f"{len(T)} cibles retenues, classées P1 (cette semaine, meilleures chances) à P3 (tentatives). **Rien n'a été envoyé.** La colonne « Vérification » dit d'où vient le contact : « vérifié 24/11 » signifie lu sur le site officiel ou l'annonce le 24 novembre 2026 ; « NON vérifié » signifie repris des notes du projet, à confirmer avant usage.","",
"Même tableau, filtrable et avec les dates de relance calculées : `07_SUIVI/suivi-campagne-2026-11-25.xlsx`.",""]
for k,title in sec.items():
    md += [f"## {title}","","| ID | Prio | Organisation | Poste / route | Canal et contact | Adresse | Vérification | CV / lettre | Jour | Mode | Notes |","|---|---|---|---|---|---|---|---|---|---|---|"]
    for t in [x for x in T if x["id"].startswith(k)]:
        md.append("| "+" | ".join(esc(v) for v in [t["id"],t["prio"],f"**{t['org']}** ({t['type']})",t["poste"],f"{t['canal']} : {t['contact']}",t["adresse"],t["verif"],f"{t['cv']} ; {t['lettre']}",t["jour"],t["mode"],t["notes"]])+" |")
    md.append("")
md += ["## D. Offres lues et écartées","","| Offre | Raison |","|---|---|"]+[f"| {a} | {b} |" for a,b in ECARTEES]+["",
"## E. Sources consultées le 24/11/2026","",
"- Emploi Dakar, rubrique Informatique & Télécoms et recherches « développeur », « stage informatique », « data », « support » : https://www.emploidakar.com/offres-demploi-informatique-telecoms-au-senegal/",
"- Fiches lues : ALTEN Support FAI (https://www.emploidakar.com/offre-demploi/alten-senegal-dakar-senegal-stage-consultant-support-fai-4/), ALTEN Full Stack orienté IA, IT4Life, Quality Center, COMI Technicien informatique, DRC Power Platform, Livoltek.",
"- SmartRecruiters ALTEN (liens courts smrtr.io/CYFpR, smrtr.io/CyqRG, smrtr.io/CwXvQ).",
"- Concoursn : recherches « développeur », « informatique », « data », « stage informatique » et fiches Dakar Mobilité, BeOpenIT, Baobab, Stellarix, Netsysteme, SAT, Kony Travel, GPF.",
"- Senjob (liste des offres du Sénégal).",
"- Sites officiels : jappandaltech.com/recrutement, baamtu.com/opportunites-de-carriere, gainde2000.sn/carrieres, lafricamobile.com, papslogistics.com, rubyx.io/careers, intouchgroup.net/carriere, wave.com/en/careers, recrutement.dakarmobilite.sn, drc.ngo.",
"- Dépôts GitHub cités dans les CV (TontyneApp, HRagentAssistant, medicalAgent, FinFlow) : publics le 24/11 (API GitHub).","",
"Non lisibles avec mes outils : EmploiSénégal (vérification anti-robot, non contournée), listes orange.jobs et sonatel.sn (chargées en JavaScript), maad.io (accès automatisé refusé). À consulter à la main."]
open("camp/02_CIBLES/cibles-dakar-2026-11-24.md","w").write("\n".join(md)+"\n")

# ---------- Tableau de suivi (CSV + XLSX) ----------
cols = ["ID","Priorité","Organisation","Type","Catégorie","Poste / route","Canal","Contact","Adresse","Vérification du contact","CV à joindre","Lettre / message","Jour prévu","Mode","Statut","Date d'envoi","Relance 1 (J+7)","Relance 2 (J+21)","Réponse / date","Prochaine action","Notes"]
rows = [[t["id"],t["prio"],t["org"],t["type"],t["cat"],t["poste"],t["canal"],t["contact"],t["adresse"],t["verif"],t["cv"],t["lettre"],t["jour"],t["mode"],"À faire","","","","","",t["notes"]] for t in T]
with open("camp/07_SUIVI/suivi-campagne-2026-11-25.csv","w",newline="",encoding="utf-8-sig") as f:
    w=csv.writer(f,delimiter=";"); w.writerow(cols); w.writerows(rows)

wb=Workbook(); ws=wb.active; ws.title="Suivi"
hdr=PatternFill("solid",fgColor="1F3864"); 
ws.append(cols)
for c in ws[1]: c.font=Font(bold=True,color="FFFFFF"); c.fill=hdr; c.alignment=Alignment(wrap_text=True,vertical="center")
for i,r in enumerate(rows, start=2):
    ws.append(r)
    ws.cell(i,17).value=f'=IF(P{i}="","",P{i}+7)'
    ws.cell(i,18).value=f'=IF(P{i}="","",P{i}+21)'
    for c in (16,17,18): ws.cell(i,c).number_format="DD/MM/YYYY"
widths=[6,8,26,20,18,34,24,40,28,30,30,26,11,16,16,12,13,13,22,26,40]
for i,wd in enumerate(widths,1): ws.column_dimensions[get_column_letter(i)].width=wd
for row in ws.iter_rows(min_row=2):
    for c in row: c.alignment=Alignment(wrap_text=True,vertical="top")
ws.freeze_panes="D2"; ws.auto_filter.ref=f"A1:{get_column_letter(len(cols))}{len(rows)+1}"
statuts=["À faire","Envoyé","Relancé 1","Relancé 2","Entretien","Test technique","Offre reçue","Refus","Sans réponse (clos)","Écarté"]
dv=DataValidation(type="list",formula1='"'+",".join(statuts)+'"',allow_blank=True); ws.add_data_validation(dv); dv.add(f"O2:O{len(rows)+200}")
dvp=DataValidation(type="list",formula1='"P1,P2,P3"'); ws.add_data_validation(dvp); dvp.add(f"B2:B{len(rows)+200}")
n=len(rows)+200
ws.conditional_formatting.add(f"A2:U{n}",FormulaRule(formula=['$O2="Entretien"'],fill=PatternFill("solid",fgColor="C6EFCE")))
ws.conditional_formatting.add(f"A2:U{n}",FormulaRule(formula=['$O2="Refus"'],fill=PatternFill("solid",fgColor="F2F2F2")))
ws.conditional_formatting.add(f"Q2:Q{n}",FormulaRule(formula=['AND($Q2<>"",$Q2<=TODAY(),$O2="Envoyé")'],fill=PatternFill("solid",fgColor="FFC7CE")))
ws.conditional_formatting.add(f"R2:R{n}",FormulaRule(formula=['AND($R2<>"",$R2<=TODAY(),$O2="Relancé 1")'],fill=PatternFill("solid",fgColor="FFC7CE")))

# Tableau de bord
tb=wb.create_sheet("Tableau de bord")
tb["A1"]="Tableau de bord de la campagne"; tb["A1"].font=Font(bold=True,size=14)
tb.append([]); tb.append(["Statut","Nombre"])
for s in statuts: tb.append([s,f'=COUNTIF(Suivi!O:O,"{s}")'])
r=tb.max_row+2
tb.cell(r,1,"Relances dues aujourd'hui ou en retard").font=Font(bold=True)
tb.cell(r,2,'=COUNTIFS(Suivi!O:O,"Envoyé",Suivi!Q:Q,"<="&TODAY())+COUNTIFS(Suivi!O:O,"Relancé 1",Suivi!R:R,"<="&TODAY())')
tb.cell(r+1,1,"Candidatures envoyées (total)").font=Font(bold=True)
tb.cell(r+1,2,'=COUNTA(Suivi!P2:P500)')
tb.column_dimensions["A"].width=42; tb.column_dimensions["B"].width=12
for c in tb[3]: c.font=Font(bold=True)

# Légende
lg=wb.create_sheet("Mode d'emploi")
for line in ["Mode d'emploi",
 "1. Après chaque envoi : passer le Statut à « Envoyé » et saisir la Date d'envoi (JJ/MM/AAAA). Les relances J+7 et J+21 se calculent seules.",
 "2. Une date de relance en rouge = relance due (aujourd'hui ou en retard).",
 "3. Après une relance : Statut « Relancé 1 » puis « Relancé 2 ». Après la relance 2 sans réponse : « Sans réponse (clos) ».",
 "4. Ligne verte = entretien obtenu. Noter la date et préparer la fiche dans MEETINGS/.",
 "5. Nouvelle cible : ajouter une ligne en bas (ID suivant : O13, S13…).",
 "Vérification : « vérifié 24/11 » = lu sur le site officiel ou l'annonce ; « NON vérifié » = à confirmer avant d'écrire.",
 "Rien n'est envoyé automatiquement : chaque envoi est fait par Exhorte."]:
    lg.append([line])
lg["A1"].font=Font(bold=True,size=14); lg.column_dimensions["A"].width=130
wb.save("camp/07_SUIVI/suivi-campagne-2026-11-25.xlsx")
print("ok", len(rows))

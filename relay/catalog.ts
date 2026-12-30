export type Track = 'de'|'ops'
export type Lang = 'en'|'ua'|'fr'
export const tr = (lang:Lang, msg:string) => msg.split('|')[{en:0,ua:1,fr:2}[lang]] ?? msg.split('|')[0]
export const pad = (n:number)=>String(n).padStart(2,'0')
export const campaigns = {
 de:[
 'First delivery|Перша доставка|Première livraison',
 'Data quality|Якість даних|Qualité des données',
 'Event windows|Вікна подій|Fenêtres temporelles',
 'Business metrics|Бізнес-метрики|Indicateurs métier',
 'Replay incident|Повторна доставка|Incident de rejeu',
 'Cleaning orders|Очищення замовлень|Nettoyage des commandes',
 'Customer profiles|Профілі клієнтів|Profils clients',
 'Warehouse joins|Зв’язки таблиць|Jointures',
 'Settlement|Взаєморозрахунки|Règlement',
 'Closing the books|Закриття періоду|Clôture des comptes'],
 ops:[
 'Service launch|Запуск сервісу|Mise en service',
 'Cache policy|Політика кешу|Politique de cache',
 'Traffic peaks|Піки трафіку|Pics de trafic',
 'Queue pressure|Черга під тиском|File sous pression',
 'Pod outage|Відмова подів|Panne de pods',
 'Edge protection|Захист на вході|Protection en entrée',
 'Elastic fleet|Еластичне масштабування|Élasticité',
 'Rolling restart|Поступовий перезапуск|Redémarrage progressif',
 'Cost control|Контроль витрат|Maîtrise des coûts',
 'Black Friday|Чорна п’ятниця|Vendredi noir']
}
export type Block = {name:string, sql:string, py:string}
export const blocks:Record<string,Block>={}
function b(id:string,name:string,sql:string,py:string){
  blocks[id]={name,sql:'SELECT '+sql,py}
}
b('valid','Keep known amounts|Відомі суми|Montants renseignés','* FROM @ WHERE amount IS NOT NULL','.dropna(subset=["amount"])')
b('paid','Sales only|Лише продажі|Ventes seules',"* FROM @ WHERE kind = 'sale'",`.query("kind == 'sale'")`)
b('refund','Refunds only|Лише повернення|Remboursements seuls',"* FROM @ WHERE kind = 'refund'",`.query("kind == 'refund'")`)
b('pos','Positive amounts|Додатні суми|Montants positifs','* FROM @ WHERE amount > 0','.query("amount > 0")')
b('min','At least 50|Від 50 включно|Au moins 50','* FROM @ WHERE amount >= 50','.query("amount >= 50")')
b('small','Below 50|Менше ніж 50|Moins de 50','* FROM @ WHERE amount < 50','.query("amount < 50")')
b('west','West region|Західний регіон|Région ouest',"* FROM @ WHERE region = 'W'",`.query("region == 'W'")`)
b('east','East region|Східний регіон|Région est',"* FROM @ WHERE region = 'E'",`.query("region == 'E'")`)
b('recent','Days 3 and up|З третього дня|Dès le jour 3','* FROM @ WHERE day >= 3','.query("day >= 3")')
b('early','Days 1 and 2|Перші два дні|Jours 1 et 2','* FROM @ WHERE day < 3','.query("day < 3")')
b('uniq','Remove exact copies|Прибрати точні копії|Dédupliquer les lignes','DISTINCT * FROM @','.drop_duplicates()')
b('keys','Unique clients|Унікальні клієнти|Clients distincts','DISTINCT client FROM @','.loc[:, ["client"]].drop_duplicates()')
b('fill','Missing to zero|Пропуски в нулі|Remplacer les vides par 0','id, client, COALESCE(amount, 0) AS amount, day, region, kind FROM @','.fillna({"amount": 0})')
b('net','Negate refunds|Повернення зі знаком мінус|Déduire les remboursements',"id, client, CASE WHEN kind = 'refund' THEN -amount ELSE amount END AS amount, day, region, kind FROM @",`.assign(amount=lambda x: x.amount.where(x.kind != "refund", -x.amount))`)
b('join','Match client tiers|Приєднати відомі тарифи|Associer les tarifs connus','e.*, c.tier FROM @ AS e INNER JOIN clients AS c USING (client)','.merge(clients, on="client", how="inner")')
b('left','Keep unmatched clients|Залишити без збігу|Garder les clients sans tarif','e.*, c.tier FROM @ AS e LEFT JOIN clients AS c USING (client)','.merge(clients, on="client", how="left")')
b('pro','Pro plan only|Лише тариф Pro|Offre Pro uniquement',"* FROM @ WHERE tier = 'Pro'",`.query("tier == 'Pro'")`)
b('unknown','Missing tiers|Тариф невідомий|Tarifs manquants','* FROM @ WHERE tier IS NULL','.loc[lambda x: x.tier.isna()]')
b('latest','Latest per client|Остання на клієнта|Dernière par client','id, client, amount, day, region, kind FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY client ORDER BY day DESC, id DESC) AS rn FROM @) WHERE rn = 1','.sort_values(["day","id"]).drop_duplicates("client", keep="last")')
b('first','First per client|Перша на клієнта|Première par client','id, client, amount, day, region, kind FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY client ORDER BY day, id) AS rn FROM @) WHERE rn = 1','.sort_values(["day","id"]).drop_duplicates("client")')
b('total','Total amount|Загальна сума|Montant total','SUM(amount) AS amount FROM @','.agg({"amount":"sum"}).to_frame().T')
b('count','Count rows|Кількість рядків|Nombre de lignes','COUNT(*) AS n FROM @','.pipe(lambda x: pd.DataFrame({"n":[len(x)]}))')
b('big','Totals above 100|Підсумки понад 100|Totaux supérieurs à 100','* FROM @ WHERE amount > 100','.query("amount > 100")')
for(const [key,label] of Object.entries({client:'Client|Клієнт|Client',day:'Day|День|Jour',region:'Region|Регіон|Région',tier:'Plan|Тариф|Offre',kind:'Type|Тип|Type'})){
  const name=(a:string,b:string,c:string)=>[a,b,c].map((x,i)=>x+' · '+label.split('|')[i]).join('|')
  const group=`.groupby("${key}", dropna=False, as_index=False)`
  b(key,name('Sum','Сума','Somme'),`${key}, SUM(amount) AS amount FROM @ GROUP BY ${key}`,group+'.amount.sum(min_count=1)')
  b('n'+key,name('Count','Кількість','Nombre'),`${key}, COUNT(*) AS n FROM @ GROUP BY ${key}`,group+'.size().rename(columns={"size":"n"})')
  b('max'+key,name('Max','Максимум','Maximum'),`${key}, MAX(amount) AS amount FROM @ GROUP BY ${key}`,group+'.amount.max()')
}
export type Table = {columns:string[],values:(string|number|null)[][]}
export function sources(n:number,variant=0):{events:Table,clients:Table}{
  const delta=variant===1?23:variant===2?-6:0
  const rows:Table['values']=[
    [1,'A',40+delta,1,'W','sale'],[2,'B',null,1,'E','sale'],[3,'C',70+delta,2,'E','sale'],
    [4,'A',10,2,'W','refund'],[5,'B',50,3,'E','sale'],[6,'A',105+delta,3,'W','sale'],
    [7,'D',0,4,'W','sale'],[8,'C',20,4,'E','refund'],[9,'D',65,4,'W','sale'],
    [10,'B',25+delta,5,'E','sale'],[11,'A',null,5,'W','sale'],[12,'D',15,5,'W','refund']
  ]
  if(n<6 && variant===0) rows.splice(6)
  if(variant===2) rows.push([13,'B',null,6,'E','refund'],[14,'C',0,6,'E','sale'],[15,'A',136,6,'W','sale'])
  if(n>=6 || variant){
    rows.splice(3,0,rows[2])
    rows.push(rows[6], rows[8])
    if(variant===1) rows.push(rows[4],rows[10])
  }
  return {events:{columns:['id','client','amount','day','region','kind'],values:rows},
    clients:{columns:['client','tier'], values:[['A','Pro'],['B','Free'],['C',variant===2?'Free':'Pro']]}}
}

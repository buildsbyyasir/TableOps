from typing import Any

def _n(d,k):
    try:v=float(d.get(k,0))
    except (TypeError,ValueError):raise ValueError(f"{k} must be a valid number.")
    if v<0:raise ValueError(f"{k} cannot be negative.")
    return v

def run_tool(tool:str,data:dict[str,Any])->dict[str,Any]:
    if tool!="order_total":raise ValueError("Unknown tool.")
    sub=_n(data,"subtotal"); discount=_n(data,"discountAmount"); tax=_n(data,"taxRatePct"); tip=_n(data,"tipPct")
    if discount>sub:raise ValueError("Discount cannot exceed subtotal.")
    taxable=sub-discount; tax_amount=taxable*tax/100; tip_amount=taxable*tip/100
    return {"subtotal":round(sub,2),"discount":round(discount,2),"tax":round(tax_amount,2),"tip":round(tip_amount,2),"total":round(taxable+tax_amount+tip_amount,2)}

def run_analytics(action:str,data:dict[str,Any])->dict[str,Any]:
    if action!="menu-engineering":raise ValueError("Unknown analytics action.")
    items=data.get("items") or []; rows=[]
    for i,x in enumerate(items):
        price=float(x.get("price",0)); cost=float(x.get("cost",0)); sold=int(x.get("unitsSold",0))
        if min(price,cost,sold)<0 or cost>price:raise ValueError("Menu item inputs must be non-negative and cost cannot exceed price.")
        rows.append({"name":str(x.get("name") or f"Item {i+1}"),"contributionMargin":round(price-cost,2),"unitsSold":sold,"totalContribution":round((price-cost)*sold,2)})
    if not rows:return {"items":[],"note":"Provide menu items to analyze."}
    avg_margin=sum(r["contributionMargin"] for r in rows)/len(rows); avg_sold=sum(r["unitsSold"] for r in rows)/len(rows)
    for r in rows:r["category"]="Star" if r["contributionMargin"]>=avg_margin and r["unitsSold"]>=avg_sold else "Puzzle" if r["contributionMargin"]>=avg_margin else "Plowhorse" if r["unitsSold"]>=avg_sold else "Dog"
    return {"items":rows,"averages":{"contributionMargin":round(avg_margin,2),"unitsSold":round(avg_sold,2)}}

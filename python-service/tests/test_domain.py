import pytest
from app.domain import run_tool, run_analytics


def test_tableops_primary_tool():
    result = run_tool("order_total", {"subtotal":84,"discountAmount":5,"taxRatePct":8,"tipPct":10})
    assert isinstance(result, dict)
    assert result


def test_unknown_tool_is_rejected():
    with pytest.raises(ValueError):
        run_tool("unknown-tool", {})


def test_unknown_analytics_is_rejected():
    with pytest.raises(ValueError):
        run_analytics("unknown-action", {})


def test_project_analytics():
    result = run_analytics("menu-engineering", {"items":[{"name":"Burger","price":12,"cost":4,"unitsSold":100},{"name":"Soup","price":8,"cost":2,"unitsSold":30},{"name":"Steak","price":25,"cost":15,"unitsSold":20},{"name":"Salad","price":10,"cost":7,"unitsSold":10}]})
    assert len(result["items"]) == 4
    assert all("category" in item for item in result["items"])

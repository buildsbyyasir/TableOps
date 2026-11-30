// Kitchen queue prioritizer for TableOps order coordination.
// Input rows: order_id,prep_minutes,minutes_until_promise (one per line on stdin).
// Build: g++ -std=c++20 -O2 -Wall -Wextra -pedantic kitchen_queue_scheduler.cpp -o kitchen_queue_scheduler
// Run:   printf "A12,8,14\nB07,5,7\n" | ./kitchen_queue_scheduler
#include <stdexcept>
#include <algorithm>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

struct Order { std::string id; int prep = 0; int dueIn = 0; int slack = 0; };
int main() {
    std::vector<Order> orders;
    std::string line;
    while (std::getline(std::cin, line)) {
        if (line.empty()) continue;
        std::stringstream row(line);
        Order order;
        std::string prepText, dueText;
        if (!std::getline(row, order.id, ',') || !std::getline(row, prepText, ',') ||
            !std::getline(row, dueText, ',')) { std::cerr << "Skipping malformed order row\n"; continue; }
        try {
            order.prep = std::stoi(prepText); order.dueIn = std::stoi(dueText);
            if (order.prep < 0 || order.dueIn < 0) throw std::invalid_argument("negative");
            order.slack = order.dueIn - order.prep;
            orders.push_back(order);
        } catch (...) { std::cerr << "Skipping invalid order row\n"; }
    }
    std::stable_sort(orders.begin(), orders.end(), [](const Order& a, const Order& b) {
        if (a.slack != b.slack) return a.slack < b.slack;
        return a.dueIn < b.dueIn;
    });
    std::cout << "Recommended kitchen sequence (lowest slack first):\n";
    for (const auto& order : orders)
        std::cout << order.id << " | prep " << order.prep << " min | due in "
                  << order.dueIn << " min | slack " << order.slack << " min\n";
    return 0;
}

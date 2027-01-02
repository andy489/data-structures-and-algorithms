// https://leetcode.com/problems/design-bus-seat-booking-system/

// Solution: Hash Map of Booked Seats with Frozen Costs — O(1) time per operation, O(m) space
class BusBooking {
    private final HashMap<String, Integer> costBySeat;
    private int total;

    public BusBooking(int n) {
        costBySeat = new HashMap<>();
        total = 0;
    }

    public void toggle(String seat) {
        Integer booked = costBySeat.remove(seat);
        if (booked != null) {
            total -= booked;
            return;
        }

        char letter = seat.charAt(0);
        int cost = 1;
        if (letter == 'A' || letter == 'D') {
            char middle = letter == 'A' ? 'B' : 'C';
            if (costBySeat.containsKey(middle + seat.substring(1))) {
                cost = 3;
            }
        }
        costBySeat.put(seat, cost);
        total += cost;
    }

    public int getTotalTime() {
        return total;
    }

    public int getMinTime() {
        return costBySeat.size();
    }
}

/**
 * Your BusBooking object will be instantiated and called as such:
 * BusBooking obj = new BusBooking(n);
 * obj.toggle(seat);
 * int param_2 = obj.getTotalTime();
 * int param_3 = obj.getMinTime();
 */

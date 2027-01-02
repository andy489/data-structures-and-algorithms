# https://leetcode.com/problems/design-bus-seat-booking-system/

class BusBooking:

    def __init__(self, n: int):
        self.cost_by_seat = {}
        self.total = 0

    def toggle(self, seat: str) -> None:
        if seat in self.cost_by_seat:
            self.total -= self.cost_by_seat.pop(seat)
            return

        letter = seat[0]
        cost = 1
        if letter == 'A' or letter == 'D':
            middle = 'B' if letter == 'A' else 'C'
            if middle + seat[1:] in self.cost_by_seat:
                cost = 3
        self.cost_by_seat[seat] = cost
        self.total += cost

    def getTotalTime(self) -> int:
        return self.total

    def getMinTime(self) -> int:
        return len(self.cost_by_seat)


# Your BusBooking object will be instantiated and called as such:
# obj = BusBooking(n)
# obj.toggle(seat)
# param_2 = obj.getTotalTime()
# param_3 = obj.getMinTime()

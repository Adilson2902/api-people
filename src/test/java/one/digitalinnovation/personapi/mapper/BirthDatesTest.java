package one.digitalinnovation.personapi.mapper;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class BirthDatesTest {
    @Test void acceptsBothFormatsAndKeepsOptionalDate() {
        LocalDate leap = LocalDate.of(2024, 2, 29);
        assertEquals(leap, BirthDates.parse("29-02-2024"));
        assertEquals(leap, BirthDates.parse("2024-02-29"));
        assertNull(BirthDates.parse(null));
    }

    @Test void rejectsCalendarErrorsAndTrailingText() {
        assertThrows(DateTimeParseException.class, () -> BirthDates.parse("29-02-2023"));
        assertThrows(DateTimeParseException.class, () -> BirthDates.parse("2024-02-30"));
        assertThrows(DateTimeParseException.class, () -> BirthDates.parse("01-01-2024 texto"));
    }
}

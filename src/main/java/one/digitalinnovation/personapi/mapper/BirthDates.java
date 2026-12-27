package one.digitalinnovation.personapi.mapper;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.ResolverStyle;

final class BirthDates {
    private static final DateTimeFormatter BR = DateTimeFormatter.ofPattern("dd-MM-uuuu")
            .withResolverStyle(ResolverStyle.STRICT);

    private BirthDates() {}

    static LocalDate parse(String value) {
        if (value == null) return null;
        String text = value.strip();
        // Além da entrada histórica, aceita o formato ISO devolvido pela consulta.
        return LocalDate.parse(text, text.length() >= 5 && text.charAt(4) == '-'
                ? DateTimeFormatter.ISO_LOCAL_DATE : BR);
    }
}

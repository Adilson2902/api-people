package one.digitalinnovation.personapi.service;

import java.util.Collections;
import java.util.Optional;
import one.digitalinnovation.personapi.dto.request.PersonDTO;
import one.digitalinnovation.personapi.dto.request.PhoneDTO;
import one.digitalinnovation.personapi.entity.Person;
import one.digitalinnovation.personapi.exception.PersonNotFoundException;
import one.digitalinnovation.personapi.repository.PersonRepository;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PersonIdentityTest {
    private final PersonRepository repository = mock(PersonRepository.class);
    private final PersonService service = new PersonService(repository);

    @Test void putUsesRouteWhenBodyHasNoIdOrAnotherId() throws Exception {
        when(repository.findById(42L)).thenReturn(Optional.of(Person.builder().id(42L).build()));
        when(repository.save(any(Person.class))).thenAnswer(call -> call.getArgument(0));
        service.updateById(42L, PersonDTO.builder().build());
        service.updateById(42L, PersonDTO.builder().id(7L).build());
        ArgumentCaptor<Person> saved = ArgumentCaptor.forClass(Person.class);
        verify(repository, times(2)).save(saved.capture());
        saved.getAllValues().forEach(person -> assertEquals(Long.valueOf(42), person.getId()));
    }

    @Test void creationDoesNotReuseBodyIdentifiers() {
        when(repository.save(any(Person.class))).thenReturn(Person.builder().id(25L).build());
        PhoneDTO phone = PhoneDTO.builder().id(77L).build();
        service.createPerson(PersonDTO.builder().id(8L).phones(Collections.singletonList(phone)).build());
        ArgumentCaptor<Person> saved = ArgumentCaptor.forClass(Person.class);
        verify(repository).save(saved.capture());
        assertNull(saved.getValue().getId());
        assertNull(saved.getValue().getPhones().get(0).getId());
    }

    @Test void missingRecordDoesNotCreateAnother() {
        when(repository.findById(42L)).thenReturn(Optional.empty());
        assertThrows(PersonNotFoundException.class, () -> service.updateById(42L, new PersonDTO()));
        verify(repository, never()).save(any(Person.class));
    }
}

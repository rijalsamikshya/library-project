#include <stdio.h>
#include <string.h>

struct Book {
    int id;
    char title[50];
    char author[50];
    int available; // 1 = available, 0 = borrowed
};

struct Book library[100];
int count = 0;

void addBook() {
    printf("Enter Book ID: ");
    scanf("%d", &library[count].id);
    printf("Enter Title: ");
    scanf(" %[^\n]s", library[count].title);
    printf("Enter Author: ");
    scanf(" %[^\n]s", library[count].author);
    library[count].available = 1;
    count++;
    printf("Book Added!\n");
}

void viewBooks() {
    printf("\n--- Library Books ---\n");
    for(int i = 0; i < count; i++) {
        printf("ID: %d, Title: %s, Author: %s, %s\n",
               library[i].id, library[i].title, library[i].author,
               library[i].available ? "Available" : "Borrowed");
    }
}

void borrowBook() {
    int id;
    printf("Enter Book ID to borrow: ");
    scanf("%d", &id);
    for(int i = 0; i < count; i++) {
        if(library[i].id == id) {
            if(library[i].available) {
                library[i].available = 0;
                printf("Book borrowed successfully!\n");
            } else {
                printf("Book is already borrowed!\n");
            }
            return;
        }
    }
    printf("Book not found!\n");
}

int main() {
    int choice;
    do {
        printf("\n--- Library Menu ---\n");
        printf("1. Add Book\n2. View Books\n3. Borrow Book\n4. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &choice);

        switch(choice) {
            case 1: addBook(); break;
            case 2: viewBooks(); break;
            case 3: borrowBook(); break;
        }
    } while(choice != 4);

    return 0;
}
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;

class Book {
    int id;
    String title, author;
    boolean available = true;
    Book(int id, String title, String author) {
        this.id = id; this.title = title; this.author = author;
    }
}

public class LibraryApp {
    static ArrayList<Book> books = new ArrayList<>();
    public static void main(String[] args) {
        JFrame frame = new JFrame("Library System");
        frame.setSize(400, 400);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new FlowLayout());

        JButton addBtn = new JButton("Add Book");
        JButton viewBtn = new JButton("View Books");

        addBtn.addActionListener(e -> {
            try {
                int id = Integer.parseInt(JOptionPane.showInputDialog("Enter Book ID"));
                String title = JOptionPane.showInputDialog("Enter Title");
                String author = JOptionPane.showInputDialog("Enter Author");
                books.add(new Book(id, title, author));
                JOptionPane.showMessageDialog(null, "Book Added!");
            } catch(Exception ex){ JOptionPane.showMessageDialog(null, "Invalid input!"); }
        });

        viewBtn.addActionListener(e -> {
            StringBuilder sb = new StringBuilder();
            for(Book b : books)
                sb.append("ID: ").append(b.id)
                  .append(", ").append(b.title)
                  .append(", ").append(b.author)
                  .append(", ").append(b.available ? "Available" : "Borrowed")
                  .append("\n");
            JOptionPane.showMessageDialog(null, sb.length() > 0 ? sb.toString() : "No books.");
        });

        frame.add(addBtn);
        frame.add(viewBtn);
        frame.setVisible(true);
    }
}
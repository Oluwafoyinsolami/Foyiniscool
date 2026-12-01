import java.util.Scanner;

// Student class
class Student {
    private String name;

    public void setName(String studentName) {
        name = studentName;
    }

    public String getName() {
        return name;
    }
}

// Main class
public class Score {

    public static void main(String args[]) {

        final int MAX_SCORE = 100;

        Scanner input = new Scanner(System.in);

        String name, matricNo;
        int testscore, examscore, totalscore;
        double averageScore;
        String status;

        // Enter student details
        System.out.println("ENTER YOUR FULL NAME:");
        name = input.nextLine();

        System.out.println("ENTER YOUR MATRIC NUMBER:");
        matricNo = input.nextLine();

        // Enter scores
        System.out.println("ENTER YOUR TEST SCORE:");
        testscore = input.nextInt();

        System.out.println("ENTER YOUR EXAM SCORE:");
        examscore = input.nextInt();

        // Create student object
        Student student = new Student();
        student.setName(name);

        // Calculate total and average
        totalscore = testscore + examscore;
        averageScore = (double) totalscore / 2;

        // Determine academic status
        if (totalscore >= 50 &&
            testscore >= 0 && testscore <= 30 &&
            examscore >= 0 && examscore <= 70) {

            status = "PASS";

        } else {
            status = "FAIL";
        }

        // Display academic report
        System.out.println("\n===== STUDENT ACADEMIC REPORT =====");

        System.out.printf("Student Name: %s%n", student.getName());
        System.out.printf("Matric Number: %s%n", matricNo);
        System.out.printf("Test Score: %d/30%n", testscore);
        System.out.printf("Exam Score: %d/70%n", examscore);
        System.out.printf("Total Score: %d/%d%n", totalscore, MAX_SCORE);
        System.out.printf("Average Score: %.2f%n", averageScore);
        System.out.printf("Academic Status: %s%n", status);

        input.close();
    }
}
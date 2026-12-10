/*
 * ============================================================
 *   PROJECT 8 : Health Symptom Tracker & Risk Score Calculator
 *   Course    : Programming Fundamentals (PF) - Theory & Lab
 *   Language  : C++
 * ------------------------------------------------------------
 *   Logs patients' reported symptoms, computes a simple
 *   weighted risk score (0-100) and flags high-risk cases
 *   for follow-up. Records are saved in "patients.txt".
 * ============================================================
 */
#include <iostream>
#include <fstream>
#include <string>
#include <iomanip>
#include <limits>
using namespace std;

// ---------------- Constants ----------------
const int MAX_PATIENTS = 100;
const int NUM_SYMPTOMS = 8;
const string DATA_FILE = "patients.txt";

// Symptom names and their weights (importance)
const string SYMPTOM_NAMES[NUM_SYMPTOMS] = {
    "Fever", "Cough", "Shortness of Breath", "Chest Pain",
    "Headache", "Fatigue", "Nausea/Vomiting", "Dizziness"
};
const int SYMPTOM_WEIGHTS[NUM_SYMPTOMS] = {3, 2, 5, 5, 1, 1, 2, 2};

// Risk thresholds
const int MODERATE_THRESHOLD = 30;
const int HIGH_THRESHOLD = 60;

// ---------------- Structure ----------------
struct Patient {
    int id;
    string name;
    int age;
    char gender;                    // M / F
    bool chronic;                   // diabetes, heart/lung disease, etc.
    int days;                       // how many days symptoms have lasted
    int severity[NUM_SYMPTOMS];     // 0 (none) to 10 (worst)
    int riskScore;
    string riskLevel;
};

// ---------------- Global data ----------------
Patient patients[MAX_PATIENTS];
int patientCount = 0;
int nextId = 1001;

// ---------------- Function prototypes ----------------
void showMenu();
int  readInt(string prompt, int minVal, int maxVal);
char readYesNo(string prompt);
void addPatient();
void inputSymptoms(Patient &p);
int  calculateRiskScore(const Patient &p);
string getRiskLevel(int score, const Patient &p);
bool hasRedFlag(const Patient &p);
void displayPatient(const Patient &p);
void displayAllPatients();
int  searchById(int id);
void searchPatient();
void updateSymptoms();
void deletePatient();
void showHighRiskCases();
void showStatistics();
void saveToFile();
void loadFromFile();
void printLine(char ch = '-', int len = 70);

// =====================================================
int main() {
    loadFromFile();
    int choice;
    do {
        showMenu();
        choice = readInt("Enter your choice: ", 0, 8);
        cout << endl;
        switch (choice) {
            case 1: addPatient();          break;
            case 2: displayAllPatients();  break;
            case 3: searchPatient();       break;
            case 4: updateSymptoms();      break;
            case 5: deletePatient();       break;
            case 6: showHighRiskCases();   break;
            case 7: showStatistics();      break;
            case 8: saveToFile();          break;
            case 0:
                saveToFile();
                cout << "Thank you for using Health Symptom Tracker. Stay healthy!\n";
                break;
        }
    } while (choice != 0);
    return 0;
}

// ---------------- Helper functions ----------------
void printLine(char ch, int len) {
    for (int i = 0; i < len; i++) cout << ch;
    cout << endl;
}

void showMenu() {
    cout << endl;
    printLine('=');
    cout << "      HEALTH SYMPTOM TRACKER & RISK SCORE CALCULATOR\n";
    printLine('=');
    cout << "  1. Add New Patient & Log Symptoms\n";
    cout << "  2. View All Patients\n";
    cout << "  3. Search Patient by ID\n";
    cout << "  4. Update Patient Symptoms\n";
    cout << "  5. Delete Patient Record\n";
    cout << "  6. Show HIGH-RISK Cases (Follow-up List)\n";
    cout << "  7. Show Statistics Report\n";
    cout << "  8. Save Records to File\n";
    cout << "  0. Save & Exit\n";
    printLine('-');
}

// Reads an integer and keeps asking until it is valid and in range
int readInt(string prompt, int minVal, int maxVal) {
    int value;
    while (true) {
        cout << prompt;
        if (cin >> value && value >= minVal && value <= maxVal) {
            cin.ignore(numeric_limits<streamsize>::max(), '\n');
            return value;
        }
        if (cin.eof()) { cout << "\nInput ended.\n"; saveToFile(); exit(0); }
        cin.clear();
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
        cout << "  Invalid input! Enter a number from " << minVal
             << " to " << maxVal << ".\n";
    }
}

char readYesNo(string prompt) {
    char c;
    while (true) {
        cout << prompt;
        if (!(cin >> c)) { cout << "\nInput ended.\n"; saveToFile(); exit(0); }
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
        c = toupper(c);
        if (c == 'Y' || c == 'N') return c;
        cout << "  Please enter Y or N.\n";
    }
}

// ---------------- Core features ----------------
void addPatient() {
    if (patientCount >= MAX_PATIENTS) {
        cout << "Storage full! Cannot add more patients.\n";
        return;
    }
    Patient p;
    p.id = nextId++;
    cout << "--- New Patient (ID: " << p.id << ") ---\n";
    do {
        cout << "Name: ";
        getline(cin, p.name);
    } while (p.name.empty());
    p.age = readInt("Age (0-120): ", 0, 120);

    char g;
    do {
        cout << "Gender (M/F): ";
        cin >> g;
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
        g = toupper(g);
    } while (g != 'M' && g != 'F');
    p.gender = g;

    p.chronic = (readYesNo("Any chronic disease (diabetes/heart/lung)? (Y/N): ") == 'Y');
    p.days = readInt("Since how many days are symptoms present (0-365): ", 0, 365);

    inputSymptoms(p);
    p.riskScore = calculateRiskScore(p);
    p.riskLevel = getRiskLevel(p.riskScore, p);

    patients[patientCount] = p;
    patientCount++;

    cout << "\nPatient added successfully!\n";
    displayPatient(p);
    if (p.riskLevel == "HIGH")
        cout << "  *** ALERT: HIGH-RISK case! Flagged for doctor follow-up. ***\n";
}

void inputSymptoms(Patient &p) {
    cout << "\nRate each symptom from 0 (none) to 10 (very severe):\n";
    for (int i = 0; i < NUM_SYMPTOMS; i++) {
        string prompt = "  " + SYMPTOM_NAMES[i] + ": ";
        p.severity[i] = readInt(prompt, 0, 10);
    }
}

/*
 * Weighted risk score formula:
 *   symptomPart = (sum of weight*severity) / (max possible) * 70
 *   + age factor      : age >= 60 -> +15, age <= 5 -> +10
 *   + chronic disease : +10
 *   + duration        : more than 7 days -> +5
 *   Final score is capped at 100.
 */
int calculateRiskScore(const Patient &p) {
    int weightedSum = 0, maxSum = 0;
    for (int i = 0; i < NUM_SYMPTOMS; i++) {
        weightedSum += SYMPTOM_WEIGHTS[i] * p.severity[i];
        maxSum += SYMPTOM_WEIGHTS[i] * 10;
    }
    double score = (double)weightedSum / maxSum * 70.0;

    if (p.age >= 60)      score += 15;
    else if (p.age <= 5)  score += 10;
    if (p.chronic)        score += 10;
    if (p.days > 7)       score += 5;

    if (score > 100) score = 100;
    return (int)(score + 0.5);   // round to nearest integer
}

// Red flag = very severe chest pain or shortness of breath
bool hasRedFlag(const Patient &p) {
    return p.severity[2] >= 8 || p.severity[3] >= 8;
}

string getRiskLevel(int score, const Patient &p) {
    if (score >= HIGH_THRESHOLD || hasRedFlag(p)) return "HIGH";
    else if (score >= MODERATE_THRESHOLD)         return "MODERATE";
    else                                          return "LOW";
}

void displayPatient(const Patient &p) {
    printLine();
    cout << "ID: " << p.id << "   Name: " << p.name
         << "   Age: " << p.age << "   Gender: " << p.gender << endl;
    cout << "Chronic Disease: " << (p.chronic ? "Yes" : "No")
         << "   Duration: " << p.days << " day(s)\n";
    cout << "Symptoms reported: ";
    bool any = false;
    for (int i = 0; i < NUM_SYMPTOMS; i++) {
        if (p.severity[i] > 0) {
            cout << SYMPTOM_NAMES[i] << "(" << p.severity[i] << ") ";
            any = true;
        }
    }
    if (!any) cout << "None";
    cout << endl;
    cout << "Risk Score: " << p.riskScore << "/100   Risk Level: " << p.riskLevel;
    if (hasRedFlag(p)) cout << "   [RED FLAG SYMPTOM]";
    cout << endl;
    printLine();
}

void displayAllPatients() {
    if (patientCount == 0) { cout << "No patient records found.\n"; return; }
    cout << left << setw(7) << "ID" << setw(22) << "Name" << setw(6) << "Age"
         << setw(8) << "Gender" << setw(9) << "Chronic" << setw(8) << "Score"
         << "Risk" << endl;
    printLine();
    for (int i = 0; i < patientCount; i++) {
        cout << left << setw(7) << patients[i].id
             << setw(22) << patients[i].name.substr(0, 20)
             << setw(6) << patients[i].age
             << setw(8) << patients[i].gender
             << setw(9) << (patients[i].chronic ? "Yes" : "No")
             << setw(8) << patients[i].riskScore
             << patients[i].riskLevel << endl;
    }
    printLine();
    cout << "Total patients: " << patientCount << endl;
}

// Linear search - returns index or -1 if not found
int searchById(int id) {
    for (int i = 0; i < patientCount; i++)
        if (patients[i].id == id) return i;
    return -1;
}

void searchPatient() {
    int id = readInt("Enter Patient ID: ", 0, 999999);
    int idx = searchById(id);
    if (idx == -1) cout << "Patient with ID " << id << " not found.\n";
    else displayPatient(patients[idx]);
}

void updateSymptoms() {
    int id = readInt("Enter Patient ID to update: ", 0, 999999);
    int idx = searchById(id);
    if (idx == -1) { cout << "Patient not found.\n"; return; }
    Patient &p = patients[idx];
    cout << "Old risk score: " << p.riskScore << " (" << p.riskLevel << ")\n";
    p.days = readInt("Since how many days are symptoms present (0-365): ", 0, 365);
    inputSymptoms(p);
    p.riskScore = calculateRiskScore(p);
    p.riskLevel = getRiskLevel(p.riskScore, p);
    cout << "Record updated. New risk score: " << p.riskScore
         << " (" << p.riskLevel << ")\n";
}

void deletePatient() {
    int id = readInt("Enter Patient ID to delete: ", 0, 999999);
    int idx = searchById(id);
    if (idx == -1) { cout << "Patient not found.\n"; return; }
    if (readYesNo("Delete " + patients[idx].name + "? (Y/N): ") == 'N') return;
    for (int i = idx; i < patientCount - 1; i++)   // shift records left
        patients[i] = patients[i + 1];
    patientCount--;
    cout << "Record deleted.\n";
}

// Shows high-risk patients sorted by score (highest first) - bubble sort
void showHighRiskCases() {
    Patient high[MAX_PATIENTS];
    int n = 0;
    for (int i = 0; i < patientCount; i++)
        if (patients[i].riskLevel == "HIGH") high[n++] = patients[i];

    if (n == 0) { cout << "No high-risk cases. All patients are stable.\n"; return; }

    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (high[j].riskScore < high[j + 1].riskScore) {
                Patient temp = high[j];
                high[j] = high[j + 1];
                high[j + 1] = temp;
            }

    cout << "!!! HIGH-RISK PATIENTS - FOLLOW-UP REQUIRED (" << n << ") !!!\n";
    for (int i = 0; i < n; i++) displayPatient(high[i]);
}

void showStatistics() {
    if (patientCount == 0) { cout << "No data available.\n"; return; }
    int low = 0, moderate = 0, high = 0, total = 0;
    int maxIdx = 0;
    int symptomCount[NUM_SYMPTOMS] = {0};

    for (int i = 0; i < patientCount; i++) {
        total += patients[i].riskScore;
        if (patients[i].riskScore > patients[maxIdx].riskScore) maxIdx = i;
        if (patients[i].riskLevel == "HIGH") high++;
        else if (patients[i].riskLevel == "MODERATE") moderate++;
        else low++;
        for (int s = 0; s < NUM_SYMPTOMS; s++)
            if (patients[i].severity[s] > 0) symptomCount[s]++;
    }
    int common = 0;
    for (int s = 1; s < NUM_SYMPTOMS; s++)
        if (symptomCount[s] > symptomCount[common]) common = s;

    cout << "=========== STATISTICS REPORT ===========\n";
    cout << "Total Patients        : " << patientCount << endl;
    cout << "Low Risk              : " << low << endl;
    cout << "Moderate Risk         : " << moderate << endl;
    cout << "High Risk             : " << high << endl;
    cout << fixed << setprecision(1);
    cout << "Average Risk Score    : " << (double)total / patientCount << endl;
    cout << "Highest Risk Patient  : " << patients[maxIdx].name
         << " (" << patients[maxIdx].riskScore << ")\n";
    cout << "Most Common Symptom   : " << SYMPTOM_NAMES[common]
         << " (" << symptomCount[common] << " patients)\n";
    cout << "\nRisk distribution:\n";
    cout << "  LOW      | "; for (int i = 0; i < low; i++) cout << "#"; cout << endl;
    cout << "  MODERATE | "; for (int i = 0; i < moderate; i++) cout << "#"; cout << endl;
    cout << "  HIGH     | "; for (int i = 0; i < high; i++) cout << "#"; cout << endl;
    cout << "=========================================\n";
}

// ---------------- File handling ----------------
// File format (one patient per line, '|' separated):
// id|name|age|gender|chronic|days|s1 s2 ... s8
void saveToFile() {
    ofstream out(DATA_FILE.c_str());
    if (!out) { cout << "Error: could not open file for writing.\n"; return; }
    for (int i = 0; i < patientCount; i++) {
        Patient &p = patients[i];
        out << p.id << "|" << p.name << "|" << p.age << "|" << p.gender << "|"
            << p.chronic << "|" << p.days << "|";
        for (int s = 0; s < NUM_SYMPTOMS; s++) out << p.severity[s] << " ";
        out << endl;
    }
    out.close();
    cout << patientCount << " record(s) saved to " << DATA_FILE << endl;
}

void loadFromFile() {
    ifstream in(DATA_FILE.c_str());
    if (!in) return;                      // no file yet - first run
    Patient p;
    char sep;
    while (patientCount < MAX_PATIENTS && in >> p.id >> sep) {
        getline(in, p.name, '|');
        in >> p.age >> sep >> p.gender >> sep >> p.chronic >> sep >> p.days >> sep;
        for (int s = 0; s < NUM_SYMPTOMS; s++) in >> p.severity[s];
        if (!in) break;
        p.riskScore = calculateRiskScore(p);
        p.riskLevel = getRiskLevel(p.riskScore, p);
        patients[patientCount++] = p;
        if (p.id >= nextId) nextId = p.id + 1;
    }
    in.close();
    cout << patientCount << " patient record(s) loaded from " << DATA_FILE << endl;
}

'use client';

import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = {
    intro: {
      title: 'What is a Void Pointer?',
      content: (
        <div>
          <p>A <code>void pointer</code> (also called a generic pointer) is a special type of pointer in C/C++ that can point to any data type.</p>

          <h3>Declaration:</h3>
          <pre><code>void *ptr;</code></pre>

          <h3>Key Characteristics:</h3>
          <ul>
            <li><strong>Type-agnostic:</strong> Can hold the address of any data type</li>
            <li><strong>Cannot be dereferenced directly:</strong> Must be cast to a specific type first</li>
            <li><strong>No pointer arithmetic:</strong> Can't increment/decrement without casting</li>
            <li><strong>Size:</strong> Same as any other pointer (typically 4 or 8 bytes)</li>
          </ul>

          <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '5px', marginTop: '20px' }}>
            <strong>⚠️ Important:</strong> Void pointers provide flexibility but sacrifice type safety. Use with caution!
          </div>
        </div>
      )
    },
    basic: {
      title: 'Basic Usage',
      content: (
        <div>
          <h3>Example 1: Storing Different Types</h3>
          <pre style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`#include <stdio.h>

int main() {
    int x = 42;
    float y = 3.14;
    char z = 'A';

    void *ptr;

    // Point to integer
    ptr = &x;
    printf("Integer: %d\\n", *(int*)ptr);

    // Point to float
    ptr = &y;
    printf("Float: %.2f\\n", *(float*)ptr);

    // Point to char
    ptr = &z;
    printf("Char: %c\\n", *(char*)ptr);

    return 0;
}`}</code></pre>

          <h3>Output:</h3>
          <pre style={{ background: '#e8f5e9', padding: '10px', borderRadius: '5px' }}><code>{`Integer: 42
Float: 3.14
Char: A`}</code></pre>

          <div style={{ background: '#e3f2fd', padding: '15px', borderRadius: '5px', marginTop: '20px' }}>
            <strong>💡 Notice:</strong> We must cast the void pointer to the correct type before dereferencing with <code>*(type*)ptr</code>
          </div>
        </div>
      )
    },
    casting: {
      title: 'Type Casting',
      content: (
        <div>
          <h3>Why Casting is Required</h3>
          <p>The compiler needs to know:</p>
          <ul>
            <li>How many bytes to read from memory</li>
            <li>How to interpret those bytes</li>
          </ul>

          <h3>Example: Incorrect vs Correct</h3>
          <pre style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`int value = 100;
void *ptr = &value;

// ❌ ERROR - Cannot dereference void pointer
// printf("%d", *ptr);

// ✅ CORRECT - Cast before dereferencing
printf("%d", *(int*)ptr);

// ❌ WRONG - Casting to wrong type
printf("%f", *(float*)ptr);  // Garbage value!

// ✅ Also works - Store in typed pointer first
int *int_ptr = (int*)ptr;
printf("%d", *int_ptr);`}</code></pre>

          <h3>Memory Layout Example:</h3>
          <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '5px', marginTop: '15px' }}>
            <div style={{ fontFamily: 'monospace', fontSize: '14px' }}>
              <div>int x = 0x12345678;</div>
              <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
                <div style={{ border: '1px solid #333', padding: '10px', background: '#fff' }}>0x78</div>
                <div style={{ border: '1px solid #333', padding: '10px', background: '#fff' }}>0x56</div>
                <div style={{ border: '1px solid #333', padding: '10px', background: '#fff' }}>0x34</div>
                <div style={{ border: '1px solid #333', padding: '10px', background: '#fff' }}>0x12</div>
              </div>
              <div style={{ marginTop: '10px' }}>
                *(int*)ptr reads all 4 bytes<br/>
                *(char*)ptr reads only 1 byte (0x78)
              </div>
            </div>
          </div>
        </div>
      )
    },
    usecases: {
      title: 'Common Use Cases',
      content: (
        <div>
          <h3>1. Generic Functions</h3>
          <pre style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`void swap(void *a, void *b, size_t size) {
    char temp[size];
    memcpy(temp, a, size);
    memcpy(a, b, size);
    memcpy(b, temp, size);
}

int main() {
    int x = 5, y = 10;
    swap(&x, &y, sizeof(int));
    printf("x=%d, y=%d\\n", x, y);  // x=10, y=5

    double d1 = 3.14, d2 = 2.71;
    swap(&d1, &d2, sizeof(double));
    printf("d1=%.2f, d2=%.2f\\n", d1, d2);  // d1=2.71, d2=3.14

    return 0;
}`}</code></pre>

          <h3>2. Dynamic Memory Allocation</h3>
          <pre style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`// malloc returns void*
void *ptr = malloc(sizeof(int) * 10);

// Cast to appropriate type
int *arr = (int*)ptr;

arr[0] = 100;
printf("%d\\n", arr[0]);

free(ptr);`}</code></pre>

          <h3>3. Callback Functions</h3>
          <pre style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`void processArray(void *arr, int n, size_t size,
                  void (*process)(void*)) {
    for(int i = 0; i < n; i++) {
        process((char*)arr + i * size);
    }
}

void printInt(void *ptr) {
    printf("%d ", *(int*)ptr);
}

int main() {
    int numbers[] = {1, 2, 3, 4, 5};
    processArray(numbers, 5, sizeof(int), printInt);
    return 0;
}`}</code></pre>

          <h3>4. Data Structures (Generic Containers)</h3>
          <pre style={{ background: '#f4f4f4', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`typedef struct Node {
    void *data;
    struct Node *next;
} Node;

// Can store any type
Node *createNode(void *data) {
    Node *node = malloc(sizeof(Node));
    node->data = data;
    node->next = NULL;
    return node;
}`}</code></pre>
        </div>
      )
    },
    pitfalls: {
      title: 'Common Pitfalls',
      content: (
        <div>
          <h3>❌ Pitfall 1: Pointer Arithmetic</h3>
          <pre style={{ background: '#ffebee', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`void *ptr = malloc(10 * sizeof(int));

// ❌ ERROR: Cannot do arithmetic on void*
// ptr++;

// ✅ CORRECT: Cast first
int *int_ptr = (int*)ptr;
int_ptr++;

// OR use char* for byte-level arithmetic
char *byte_ptr = (char*)ptr;
byte_ptr += sizeof(int);`}</code></pre>

          <h3>❌ Pitfall 2: Wrong Type Cast</h3>
          <pre style={{ background: '#ffebee', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`int x = 100;
void *ptr = &x;

// ❌ WRONG: Interpreting int as float
float f = *(float*)ptr;  // Garbage value!

// ✅ CORRECT: Use proper type
int value = *(int*)ptr;`}</code></pre>

          <h3>❌ Pitfall 3: Lost Type Information</h3>
          <pre style={{ background: '#ffebee', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`void storeValue(void *ptr) {
    // How do we know what type ptr points to?
    // We need additional information!
}

// ✅ SOLUTION: Pass type information
void storeValue(void *ptr, enum Type type, void *value) {
    switch(type) {
        case INT: *(int*)ptr = *(int*)value; break;
        case FLOAT: *(float*)ptr = *(float*)value; break;
        // ...
    }
}`}</code></pre>

          <h3>❌ Pitfall 4: Memory Leaks</h3>
          <pre style={{ background: '#ffebee', padding: '15px', borderRadius: '5px', overflow: 'auto' }}><code>{`void *ptr = malloc(100);
int *int_ptr = (int*)ptr;

// ❌ Lost original pointer
ptr = malloc(200);  // Memory leak!

// ✅ CORRECT: Free before reassigning
free(ptr);
ptr = malloc(200);`}</code></pre>

          <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '5px', marginTop: '20px' }}>
            <strong>⚠️ Best Practice:</strong> Always track the original type when using void pointers!
          </div>
        </div>
      )
    },
    quiz: {
      title: 'Test Your Knowledge',
      content: <Quiz />
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Sidebar */}
      <div style={{ width: '280px', background: '#2c3e50', color: 'white', padding: '20px', boxShadow: '2px 0 5px rgba(0,0,0,0.1)' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '30px', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
          Void Pointers
        </h1>
        <nav>
          {Object.keys(sections).map(key => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              style={{
                display: 'block',
                width: '100%',
                padding: '12px 15px',
                marginBottom: '8px',
                background: activeSection === key ? '#3498db' : 'transparent',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => {
                if (activeSection !== key) e.target.style.background = '#34495e';
              }}
              onMouseLeave={(e) => {
                if (activeSection !== key) e.target.style.background = 'transparent';
              }}
            >
              {sections[key].title}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '40px', maxWidth: '900px' }}>
        <div style={{ background: 'white', borderRadius: '10px', padding: '40px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '25px', color: '#2c3e50', borderBottom: '3px solid #3498db', paddingBottom: '10px' }}>
            {sections[activeSection].title}
          </h2>
          <div style={{ fontSize: '16px', lineHeight: '1.8', color: '#333' }}>
            {sections[activeSection].content}
          </div>
        </div>
      </div>
    </div>
  );
}

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What is the size of a void pointer?",
      options: [
        "0 bytes",
        "Same as any other pointer",
        "Depends on what it points to",
        "Always 4 bytes"
      ],
      correct: 1
    },
    {
      id: 2,
      question: "Can you dereference a void pointer directly?",
      options: [
        "Yes, always",
        "No, you must cast it first",
        "Only if it points to an integer",
        "Yes, but only in C++"
      ],
      correct: 1
    },
    {
      id: 3,
      question: "What does malloc() return?",
      options: [
        "int*",
        "char*",
        "void*",
        "NULL*"
      ],
      correct: 2
    },
    {
      id: 4,
      question: "Which operation is NOT allowed on void pointers?",
      options: [
        "Assignment",
        "Comparison",
        "Pointer arithmetic",
        "Passing to functions"
      ],
      correct: 2
    }
  ];

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) correct++;
    });
    return correct;
  };

  return (
    <div>
      {questions.map((q, idx) => (
        <div key={q.id} style={{ marginBottom: '30px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>
            {idx + 1}. {q.question}
          </h4>
          {q.options.map((option, optIdx) => (
            <label
              key={optIdx}
              style={{
                display: 'block',
                padding: '10px',
                marginBottom: '8px',
                background: answers[q.id] === optIdx ? '#3498db' : 'white',
                color: answers[q.id] === optIdx ? 'white' : '#333',
                borderRadius: '5px',
                cursor: 'pointer',
                border: showResults && optIdx === q.correct ? '3px solid #27ae60' : '1px solid #ddd'
              }}
            >
              <input
                type="radio"
                name={`question-${q.id}`}
                checked={answers[q.id] === optIdx}
                onChange={() => handleAnswer(q.id, optIdx)}
                style={{ marginRight: '10px' }}
              />
              {option}
              {showResults && optIdx === q.correct && ' ✓'}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={() => setShowResults(true)}
        style={{
          padding: '12px 30px',
          background: '#27ae60',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: 'pointer',
          marginRight: '10px'
        }}
      >
        Check Answers
      </button>

      {showResults && (
        <div style={{ marginTop: '20px', padding: '20px', background: '#e8f5e9', borderRadius: '8px' }}>
          <h3>Your Score: {calculateScore()} / {questions.length}</h3>
          <p>
            {calculateScore() === questions.length && "Perfect! You've mastered void pointers! 🎉"}
            {calculateScore() >= questions.length * 0.7 && calculateScore() < questions.length && "Great job! Review the sections above for topics you missed."}
            {calculateScore() < questions.length * 0.7 && "Keep studying! Go through the tutorial sections again."}
          </p>
        </div>
      )}
    </div>
  );
}

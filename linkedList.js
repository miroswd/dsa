/**
A linked list is a data structure where each node stores a value and a reference to the next node, and in a doubly linked list, also to the previous node.
Unlike arrays, elements are not stored contiguously in memory, which allows efficient insertions and removals but makes random access slower.
*/
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.previous = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    add_to_front(value) {
        const node = new Node(value);

        if (!this.head) {
            this.head = this.tail = node;
        } else {
            node.next = this.head;
            this.head.previous = node;            
            this.head = node;
        }
    }

    add_to_end(value){
        const node = new Node(value);

        if (!this.head) {
            this.head = this.tail = node
        } else {
            node.previous = this.tail;
            this.tail.next = node;            
            this.tail = node;
        }
    }

    remove_from_front(){
        if (!this.head) return null

        const current = this.head;
        if (this.head === this.tail) {
            this.head = this.tail = null
        } else {
            this.head = current.next;
            this.head.previous = null
        }

        current.next = null // garbage collector 
        return current.value;      
    }

    remove_from_end() {
        if (!this.head) return null;

        const current = this.tail;
        if (this.head === this.tail) {
            this.head = this.tail = null
        } else {
            this.tail = current.previous;
            this.tail.next = null;
        }
        
        current.previous = null;
        return current.value
    }

    print_foward() {
        let current = this.head;
        while(current) {
            console.log(current.value);
            current = current.next
        }
    }

    print_backward() {
        let current = this.tail;

        while (current) {
            console.log(current.value)
            current = current.previous
        }
    }
}

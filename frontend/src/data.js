const boardData = [
  {
    id: 1,
    title: "Office",
    batches: [
      {
        id: 101,
        board: "To Do",
        tasks: [
          {
            id: 1001,
            task: "Finish project proposal",
            completed: false,
            priority: "high"
          },
          {
            id: 1002,
            task: "Attend team meeting at 3 PM",
            completed: false,
            priority: "medium"
          },
          {
            id: 1003,
            task: "Review code for new feature",
            completed: false,
            priority: "low"
          }
        ]
      },
      {
        id: 102,
        board: "In Progress",
        tasks: [
          {
            id: 1004,
            task: "Prepare sprint report",
            completed: false,
            priority: "high"
          }
        ]
      },
      {
        id: 103,
        board: "Completed",
        tasks: [
          {
            id: 1005,
            task: "Update documentation",
            completed: true,
            priority: "medium"
          }
        ]
      }
    ]
  },

  {
    id: 2,
    title: "Home",
    batches: [
      {
        id: 201,
        board: "To Do",
        tasks: [
          {
            id: 2001,
            task: "Prepare lunch",
            completed: false,
            priority: "medium"
          },
          {
            id: 2002,
            task: "Clean kitchen",
            completed: false,
            priority: "low"
          }
        ]
      },
      {
        id: 202,
        board: "In Progress",
        tasks: [
          {
            id: 2003,
            task: "Organize wardrobe",
            completed: false,
            priority: "medium"
          }
        ]
      },
      {
        id: 203,
        board: "Completed",
        tasks: [
          {
            id: 2004,
            task: "Pay electricity bill",
            completed: true,
            priority: "high"
          }
        ]
      }
    ]
  },

  {
    id: 3,
    title: "College",
    batches: [
      {
        id: 301,
        board: "To Do",
        tasks: [
          {
            id: 3001,
            task: "Complete DBMS assignment",
            completed: false,
            priority: "high"
          },
          {
            id: 3002,
            task: "Study Operating Systems",
            completed: false,
            priority: "medium"
          }
        ]
      },
      {
        id: 302,
        board: "In Progress",
        tasks: [
          {
            id: 3003,
            task: "Prepare presentation",
            completed: false,
            priority: "medium"
          }
        ]
      },
      {
        id: 303,
        board: "Completed",
        tasks: [
          {
            id: 3004,
            task: "Submit lab record",
            completed: true,
            priority: "low"
          }
        ]
      }
    ]
  }
];

export default boardData;
/**
 * JSONPlaceholder API Tests
 *
 * Example test file demonstrating Glubean SDK usage.
 * Run locally: glubean run api.test.ts
 */

import { test } from "@glubean/sdk";

// ============================================================================
// Posts API Tests
// ============================================================================

export const listPosts = test(
  {
    id: "list-posts",
    name: "List All Posts",
    tags: ["posts", "smoke"],
  },
  async (ctx) => {
    const baseUrl = ctx.vars.require("BASE_URL");
    ctx.log("Fetching all posts...");

    const response = await fetch(`${baseUrl}/posts`);
    const posts = await response.json();

    ctx.assert(response.status === 200, "Should return 200", {
      actual: response.status,
      expected: 200,
    });
    ctx.assert(Array.isArray(posts), "Should return array");
    ctx.assert(posts.length === 100, "Should have 100 posts", {
      actual: posts.length,
      expected: 100,
    });

    ctx.log(`Found ${posts.length} posts`);
  }
);

export const getPostById = test(
  {
    id: "get-post",
    name: "Get Post by ID",
    tags: ["posts"],
  },
  async (ctx) => {
    const baseUrl = ctx.vars.require("BASE_URL");
    const postId = 1;
    ctx.log(`Fetching post ${postId}...`);

    const response = await fetch(`${baseUrl}/posts/${postId}`);
    const post = await response.json();

    ctx.assert(response.status === 200, "Should return 200");
    ctx.assert(post.id === postId, "Post ID should match", {
      actual: post.id,
      expected: postId,
    });
    ctx.assert(!!post.title, "Post should have title");
    ctx.assert(!!post.body, "Post should have body");

    ctx.log(`Post title: "${post.title.substring(0, 50)}..."`);
  }
);

export const createPost = test(
  {
    id: "create-post",
    name: "Create New Post",
    tags: ["posts", "crud"],
  },
  async (ctx) => {
    const baseUrl = ctx.vars.require("BASE_URL");
    const newPost = {
      userId: 1,
      title: "Test Post from Glubean",
      body: "This post was created by an automated test.",
    };

    ctx.log("Creating new post...");

    const response = await fetch(`${baseUrl}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    });
    const created = await response.json();

    ctx.assert(response.status === 201, "Should return 201 Created", {
      actual: response.status,
      expected: 201,
    });
    ctx.assert(!!created.id, "Should return post ID");
    ctx.assert(created.title === newPost.title, "Title should match");

    ctx.log(`Created post with ID: ${created.id}`);
  }
);

// ============================================================================
// Users API Tests
// ============================================================================

export const listUsers = test(
  {
    id: "list-users",
    name: "List All Users",
    tags: ["users", "smoke"],
  },
  async (ctx) => {
    const baseUrl = ctx.vars.require("BASE_URL");

    ctx.log("Fetching all users...");

    const response = await fetch(`${baseUrl}/users`);
    const users = await response.json();

    ctx.assert(response.status === 200, "Should return 200");
    ctx.assert(Array.isArray(users), "Should return array");
    ctx.assert(users.length === 10, "Should have 10 users", {
      actual: users.length,
      expected: 10,
    });

    ctx.log(`Found ${users.length} users`);
  }
);

export const getUserById = test(
  {
    id: "get-user",
    name: "Get User by ID",
    tags: ["users"],
  },
  async (ctx) => {
    const baseUrl = ctx.vars.require("BASE_URL");
    const userId = 1;

    ctx.log(`Fetching user ${userId}...`);

    const response = await fetch(`${baseUrl}/users/${userId}`);
    const user = await response.json();

    ctx.assert(response.status === 200, "Should return 200");
    ctx.assert(user.id === userId, "User ID should match");
    ctx.assert(!!user.name, "User should have name");
    ctx.assert(!!user.email, "User should have email");

    ctx.log(`Found user: ${user.name} (${user.email})`);
  }
);

// ============================================================================
// Todos API Tests
// ============================================================================

export const listTodos = test(
  {
    id: "list-todos",
    name: "List All Todos",
    tags: ["todos", "smoke"],
  },
  async (ctx) => {
    const baseUrl = ctx.vars.require("BASE_URL");

    ctx.log("Fetching all todos...");

    const response = await fetch(`${baseUrl}/todos`);
    const todos = await response.json();

    ctx.assert(response.status === 200, "Should return 200");
    ctx.assert(Array.isArray(todos), "Should return array");
    ctx.assert(todos.length === 200, "Should have 200 todos", {
      actual: todos.length,
      expected: 200,
    });

    const completed = todos.filter(
      (t: { completed: boolean }) => t.completed
    ).length;
    ctx.log(`Found ${todos.length} todos (${completed} completed)`);
  }
);

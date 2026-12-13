---
title: "C 语言黑魔法"
pubDatetime: 2026-12-14T00:00:00+08:00
description: "In nomine GCC, et Clang, et Spiritus Undefined."
draft: false
tags:
  - C
---

## 省略中间项的?:

> https://gcc.gnu.org/onlinedocs/gcc/Conditionals.html

```c
x ? x : y
```

可以写为

```c
x ?: y
```

从而避免 `x` 被求值两次。



## 嵌套函数

> https://gcc.gnu.org/onlinedocs/gcc/Nested-Functions.html

在一个函数内嵌套定义另一个函数。内层函数可以使用 `goto` 跳转到外层，可以像闭包一样使用外层函数的变量。并且我们可以取内层函数的函数指针，甚至将其传递出去使用。

```c
int main() {
    int a = 2;

    int plus() {
        return a + 1;
    }
}
```

- 如果嵌套函数没有引用外层函数的变量，它会被提升为普通函数。
- 如果嵌套函数引用了外层函数的变量，它的代码可能会被放在外层函数的栈上。因此调用它时，要求外层函数在运行中，且要求栈可执行。

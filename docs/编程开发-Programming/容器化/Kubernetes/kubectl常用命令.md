---
NoteStatus: published
---

# kubectl 常用命令

> [kubectl 命令速查](https://kubernetes.io/docs/reference/kubectl/quick-reference/) · [命名空间](https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/)

## 1. 查询

### 1.1 查看当前上下文和命名空间

查询 Pod、Deployment 等有命名空间的资源时，如果未指定 `-n` 或 `-A`，kubectl 会使用当前上下文（context）配置的命名空间。该配置为空时，才使用 `default`。

```bash
# 当前上下文名称
kubectl config current-context

# 当前上下文中显式配置的命名空间，未设置时输出为空
kubectl config view --minify -o jsonpath='{.contexts[0].context.namespace}'
```

### 1.2 查询 Pod 和 Deployment

下面以 `jenkins` 为例。`-n jenkins` 只查询该命名空间，`--all-namespaces`（简写 `-A`）查询所有命名空间。

```bash
kubectl get pod -n jenkins
kubectl get pod --all-namespaces
```

```bash
kubectl get deployment -n jenkins
kubectl get deployment --all-namespaces
```

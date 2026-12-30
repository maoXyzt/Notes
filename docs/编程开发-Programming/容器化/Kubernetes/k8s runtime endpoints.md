---
NoteStatus: published
---

# k8s runtime endpoints

Linux 上常见的容器运行时默认端点如下。若安装时改过套接字路径，以节点实际配置为准。

| Runtime | Endpoint |
| --- | --- |
| containerd | unix:///var/run/containerd/containerd.sock |
| CRI-O | unix:///var/run/crio/crio.sock |
| Docker Engine（使用 cri-dockerd） | unix:///var/run/cri-dockerd.sock |

参考：[Kubernetes 官方文档中的容器运行时端点](https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/install-kubeadm/#installing-a-container-runtime)。

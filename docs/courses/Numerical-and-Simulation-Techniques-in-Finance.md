---
title: Numerical and Simulation Techniques in Finance
editLink: false
---

# Numerical and Simulation Techniques in Finance

教一些PDE数值解和一些Simulation的东西，需要一定的python基础

## 文件列表

::: tip 下载说明
- 点击文件旁边的 **"下载"** 按钮下载单个文件
- 点击文件夹旁边的 **"下载文件夹"** 按钮下载整个文件夹（ZIP格式）
:::

<script setup>
import { reactive, onMounted } from 'vue'

const treeData = reactive([
  {
    "name": "Numerical and Simulation Techniques in Finance",
    "type": "directory",
    "isOpen": false,
    "children": [
      {
        "name": "Assignment 25fall",
        "type": "directory",
        "isOpen": false,
        "children": [
          {
            "name": "assignment_1.ipynb",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall/assignment_1.ipynb",
            "downloadText": "下载 assignment_1.ipynb"
          },
          {
            "name": "assignment_2.ipynb",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall/assignment_2.ipynb",
            "downloadText": "下载 assignment_2.ipynb"
          },
          {
            "name": "assignment_3.ipynb",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall/assignment_3.ipynb",
            "downloadText": "下载 assignment_3.ipynb"
          },
          {
            "name": "solution_assignment_1.ipynb",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall/solution_assignment_1.ipynb",
            "downloadText": "下载 solution_assignment_1.ipynb"
          },
          {
            "name": "solution_assignment_2.ipynb",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall/solution_assignment_2.ipynb",
            "downloadText": "下载 solution_assignment_2.ipynb"
          },
          {
            "name": "solution_assignment_3.ipynb",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall/solution_assignment_3.ipynb",
            "downloadText": "下载 solution_assignment_3.ipynb"
          }
        ],
        "downloadUrl": "/folder/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Assignment%2025fall",
        "downloadText": "下载整个 Assignment 25fall 文件夹 (ZIP格式)"
      },
      {
        "name": "Notes 25fall",
        "type": "directory",
        "isOpen": false,
        "children": [
          {
            "name": "0_introduction.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/0_introduction.pdf",
            "downloadText": "下载 0_introduction.pdf"
          },
          {
            "name": "1_programming.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/1_programming.pdf",
            "downloadText": "下载 1_programming.pdf"
          },
          {
            "name": "2_numerical_computation.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/2_numerical_computation.pdf",
            "downloadText": "下载 2_numerical_computation.pdf"
          },
          {
            "name": "3_finite_difference.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/3_finite_difference.pdf",
            "downloadText": "下载 3_finite_difference.pdf"
          },
          {
            "name": "4_univariate_simulation.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/4_univariate_simulation.pdf",
            "downloadText": "下载 4_univariate_simulation.pdf"
          },
          {
            "name": "5_multivariate_simulation.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/5_multivariate_simulation.pdf",
            "downloadText": "下载 5_multivariate_simulation.pdf"
          },
          {
            "name": "6_monte_carlo.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/6_monte_carlo.pdf",
            "downloadText": "下载 6_monte_carlo.pdf"
          },
          {
            "name": "7_advanced_monte_carlo.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall/7_advanced_monte_carlo.pdf",
            "downloadText": "下载 7_advanced_monte_carlo.pdf"
          }
        ],
        "downloadUrl": "/folder/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/Notes%2025fall",
        "downloadText": "下载整个 Notes 25fall 文件夹 (ZIP格式)"
      },
      {
        "name": "textbooks 25fall",
        "type": "directory",
        "isOpen": false,
        "children": [
          {
            "name": "Finite Difference Methods in Financial Engineering A Partial Differential Equation Approach (2006) Daniel J. Duffy.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/textbooks%2025fall/Finite%20Difference%20Methods%20in%20Financial%20Engineering%20A%20Partial%20Differential%20Equation%20Approach%20(2006)%20Daniel%20J.%20Duffy.pdf",
            "downloadText": "下载 Finite Difference Methods in Financial Engineering A Partial Differential Equation Approach (2006) Daniel J. Duffy.pdf"
          },
          {
            "name": "Monte Carlo Methods and Models in Finance and Insurance (2010) Ralf Korn, Elke Korn, Gerald Kroisandt.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/textbooks%2025fall/Monte%20Carlo%20Methods%20and%20Models%20in%20Finance%20and%20Insurance%20(2010)%20Ralf%20Korn%2C%20Elke%20Korn%2C%20Gerald%20Kroisandt.pdf",
            "downloadText": "下载 Monte Carlo Methods and Models in Finance and Insurance (2010) Ralf Korn, Elke Korn, Gerald Kroisandt.pdf"
          },
          {
            "name": "Numerical Methods and Optimization in Finance (2019) Manfred Gilli, Dietmar Maringer, Enrico Schumann.pdf",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/textbooks%2025fall/Numerical%20Methods%20and%20Optimization%20in%20Finance%20(2019)%20Manfred%20Gilli%2C%20Dietmar%20Maringer%2C%20Enrico%20Schumann.pdf",
            "downloadText": "下载 Numerical Methods and Optimization in Finance (2019) Manfred Gilli, Dietmar Maringer, Enrico Schumann.pdf"
          },
          {
            "name": "Python for Finance Mastering Data-Driven Finance (2019) Yves Hilpisch.epub",
            "type": "file",
            "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/textbooks%2025fall/Python%20for%20Finance%20Mastering%20Data-Driven%20Finance%20(2019)%20Yves%20Hilpisch.epub",
            "downloadText": "下载 Python for Finance Mastering Data-Driven Finance (2019) Yves Hilpisch.epub"
          }
        ],
        "downloadUrl": "/folder/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/textbooks%2025fall",
        "downloadText": "下载整个 textbooks 25fall 文件夹 (ZIP格式)"
      },
      {
        "name": "FINM4053 Numerical and Simulation Techniques in Finance.pdf",
        "type": "file",
        "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/FINM4053%20Numerical%20and%20Simulation%20Techniques%20in%20Finance.pdf",
        "downloadText": "下载 FINM4053 Numerical and Simulation Techniques in Finance.pdf"
      },
      {
        "name": "project 25fall.pdf",
        "type": "file",
        "downloadUrl": "/file/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance/project%2025fall.pdf",
        "downloadText": "下载 project 25fall.pdf"
      }
    ],
    "downloadUrl": "/folder/Numerical-and-Simulation-Techniques-in-Finance/Numerical%20and%20Simulation%20Techniques%20in%20Finance",
    "downloadText": "下载整个 Numerical and Simulation Techniques in Finance 文件夹 (ZIP格式)"
  }
])
const courseDownloadUrl = '/folder/Numerical-and-Simulation-Techniques-in-Finance'

// 添加全局下载函数，方便调试
if (typeof window !== 'undefined') {
  window.downloadFile = async (path) => {
    try {
      const { hostname, port } = window.location;
      const url = (!port || port === '80' || port === '443')
        ? path
        : `http://${hostname}:8787${path}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`下载失败: ${response.status}`);

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = 'download';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('下载错误:', error);
      alert(`下载失败: ${error.message}`);
    }
  };
}
</script>

<ClientOnly>
  <div class="tree-container">
    <FileTree :data="treeData" :courseDownloadUrl="courseDownloadUrl" />
  </div>
</ClientOnly>

<style>
.tree-container {
  margin-top: 20px;
  padding: 20px;
  background-color: var(--vp-c-bg-soft);
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
}

/* 响应式调整 */
@media (max-width: 768px) {
  .tree-container {
    padding: 12px;
  }

  .folder-header,
  .file {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .folder-actions,
  .file-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
# Chevalley 기저

# 개요

**Chevalley 기저(Chevalley basis)** 는 복소 반단순 [Lie 대수](lie-algebras.md)의 기저 가운데 두 기저 원소의 괄호를 기저로 전개한 계수가 모두 정수가 되도록 고른 것이다. 복소 Lie 대수의 괄호 규칙을 유한체 $\mathbb F_p$ 위로 옮기려면 그 규칙에 $p$ 로 나누는 계수가 없어야 한다. 근공간마다 원소 하나를 고르는 배율을 근끼리 맞추면 모든 계수가 정수가 되고, 그 기저의 정수 계수 결합 전체가 임의의 체로 옮겨지는 Lie 대수가 된다.

# 직관

$\mathfrak{sl}(3)$ 은 성분이 정수인 행렬 $E_{ij}$ 로 적히므로 성분을 $\mathbb F_p$ 의 원소로 읽으면 같은 괄호 계산이 $\mathbb F_p$ 위에서도 된다. 행렬로 적히지 않고 [Cartan 부분대수](cartan-subalgebras.md)의 근공간 분해로만 주어진 대수에서는 1차원인 근공간마다 원소 하나를 골라야 하고, 그 원소의 상수배는 마음대로 고를 수 있다.

$\mathfrak{sl}(3)$ 의 근 $\alpha=\varepsilon_1-\varepsilon_2$, $\beta=\varepsilon_2-\varepsilon_3$ 에 대해 근공간의 원소를 $X_\alpha=E_{12}$, $X_\beta=2E_{23}$, $X_{\alpha+\beta}=3E_{13}$ 으로 고른다. 그러면 다음 괄호가 나온다.

$$
\lbrack X_\alpha,X_\beta\rbrack=2E_{13}=\frac23 X_{\alpha+\beta}
$$

계수 $2/3$ 에는 분모 $3$ 이 있어 $\mathbb F_3$ 위에서는 이 괄호 규칙을 적을 수 없다. 대수는 그대로인데 근공간 원소의 배율 때문에 계수가 분수로 바뀐다.

배율 때문에 막혔으니 배율을 근끼리 맞춘다. 근 $\gamma$ 와 $-\gamma$ 의 원소 쌍마다 괄호가 정해진 대각행렬이 되도록 정한다. $\mathfrak{sl}(3)$ 에서는 $X_{\varepsilon_i-\varepsilon_j}=E_{ij}$ 로 두면 $\lbrack E_{ij},E_{ji}\rbrack=E_{ii}-E_{jj}$ 이고, 모든 괄호의 계수가 $0,\pm1,\pm2$ 가운데 하나다. 행렬로 적히지 않는 반단순 Lie 대수에서도 이렇게 맞추면 계수가 정수가 된다.

# 정의

이 절의 예는 직관 절의 $\mathfrak{sl}(3)$ 이다. $\mathfrak h$ 는 대각합이 $0$ 인 대각행렬 전체이고, 근은 $\varepsilon_i-\varepsilon_j$ ($i\ne j$) 여섯 개, 단순근은 $\alpha_1=\varepsilon_1-\varepsilon_2$, $\alpha_2=\varepsilon_2-\varepsilon_3$ 이다.

## 쌍대근

$\mathfrak g$ 는 복소 반단순 Lie 대수, $\mathfrak h$ 는 Cartan 부분대수, $\Phi$ 는 근 전체다. [근계](root-systems.md)의 내적 $(\cdot,\cdot)$ 은 Killing 형식(Killing form)이 $\mathfrak h^\ast$ 에 주는 것이고, $\langle\beta,\alpha\rangle=2(\beta,\alpha)/(\alpha,\alpha)$ 다.

근 $\alpha$ 의 **쌍대근(coroot)** $H_\alpha$ 는 모든 근 $\beta$ 에 대해 다음 등식을 만족하는 $\mathfrak h$ 의 원소다.

$$
\beta(H_\alpha)=\langle\beta,\alpha\rangle
$$

근들이 $\mathfrak h^\ast$ 를 생성하므로 $H_\alpha$ 는 하나뿐이다. Killing 형식으로 $\alpha$ 에 대응하는 $\mathfrak h$ 의 원소를 $t_\alpha$ 라 하면 $H_\alpha=2t_\alpha/(\alpha,\alpha)$ 가 이 조건을 만족한다. 단순근 $\alpha_i$ 의 쌍대근을 $H_i=H_{\alpha_i}$ 로 쓴다.

$\mathfrak{sl}(3)$ 에서 $H_{\varepsilon_i-\varepsilon_j}=E_{ii}-E_{jj}$ 다. $H_1=E_{11}-E_{22}$ 에서 $\alpha_1(H_1)=1-(-1)=2$, $\alpha_2(H_1)=-1-0=-1$ 이고, 이것은 근계 문서의 $A_2$ Cartan 행렬의 첫 행 $(2,-1)$ 과 같다.

## Chevalley 기저

**Chevalley 기저** 는 $H_1,\dots,H_n$ 과 근마다 하나씩 고른 $X_\alpha\in\mathfrak g_\alpha$ 로 이루어진 $\mathfrak g$ 의 기저로, 다음 두 조건을 만족하는 것이다.

- 모든 근 $\alpha$ 에 대해 $\lbrack X_\alpha,X_{-\alpha}\rbrack=H_\alpha$ 다.
- $\alpha,\beta,\alpha+\beta$ 가 근일 때 $\lbrack X_\alpha,X_\beta\rbrack=N_{\alpha,\beta}X_{\alpha+\beta}$ 로 수 $N_{\alpha,\beta}$ 를 정하면 $N_{-\alpha,-\beta}=-N_{\alpha,\beta}$ 다.

$N_{\alpha,\beta}$ 를 **구조상수(structure constant)** 라 한다.

$\mathfrak{sl}(3)$ 의 $H_1,H_2$ 와 $X_{\varepsilon_i-\varepsilon_j}=E_{ij}$ 는 Chevalley 기저다. 첫 조건은 $\lbrack E_{ij},E_{ji}\rbrack=E_{ii}-E_{jj}=H_{\varepsilon_i-\varepsilon_j}$ 다. 둘째 조건은 $\lbrack E_{12},E_{23}\rbrack=E_{13}$ 과 $\lbrack E_{21},E_{32}\rbrack=-E_{31}$ 에서 $N_{\alpha_1,\alpha_2}=1$, $N_{-\alpha_1,-\alpha_2}=-1$ 로 확인된다. 직관 절의 $X_\beta=2E_{23}$ 은 $X_{-\beta}=E_{32}$ 와 괄호를 취하면 $2H_\beta$ 가 되어 첫 조건을 어긴다.

# 성질

## Chevalley 정리

Chevalley 정리(Chevalley's theorem)는 다음 두 진술로 이뤄진다[^1].

1. 모든 복소 반단순 Lie 대수에 Chevalley 기저가 있다.
2. Chevalley 기저에서 $\alpha,\beta,\alpha+\beta$ 가 근이고 $\beta-r\alpha,\dots,\beta$ 가 근인 가장 큰 정수가 $r$ 이면 다음 등식이 성립한다.

$$
N_{\alpha,\beta}=\pm(r+1)
$$

$\mathfrak{sl}(3)$ 에서 $\beta-\alpha=(\varepsilon_2-\varepsilon_3)-(\varepsilon_1-\varepsilon_2)$ 은 근이 아니므로 $r=0$ 이고, $N_{\alpha_1,\alpha_2}=1$ 과 맞는다.

증명은 $\mathfrak h$ 에서 $-1$ 배이고 $\mathfrak g_\alpha$ 를 $\mathfrak g_{-\alpha}$ 로 보내는 자기동형 $\sigma$ 에서 시작한다. 존재는 이 $\sigma$ 에서 나온다. $X_\alpha$ 마다 $\sigma(X_\alpha)=-X_{-\alpha}$ 이고 $\lbrack X_\alpha,X_{-\alpha}\rbrack=H_\alpha$ 가 되도록 배율을 고르면 $\sigma$ 를 괄호에 적용해 $N_{-\alpha,-\beta}=-N_{\alpha,\beta}$ 가 나온다. 크기는 $\alpha$ 사슬 $\beta-r\alpha,\dots,\beta+q\alpha$ 위의 $\mathfrak{sl}(2)$ 표현에서 다음 두 등식을 얻어 정한다[^1].

$$
\begin{gathered}
N_{\alpha,\beta}^2=q(r+1)\frac{(\alpha+\beta,\alpha+\beta)}{(\beta,\beta)}\cr
\frac{(\alpha+\beta,\alpha+\beta)}{(\beta,\beta)}=\frac{r+1}{q}
\end{gathered}
$$

두 식을 합치면 $N_{\alpha,\beta}^2=(r+1)^2$ 이다.

## 정수 구조

Chevalley 기저에서 괄호는 다음 네 식으로 주어진다.

$$
\begin{gathered}
\lbrack H_i,H_j\rbrack=0\cr
\lbrack H_i,X_\alpha\rbrack=\langle\alpha,\alpha_i\rangle X_\alpha\cr
\lbrack X_\alpha,X_{-\alpha}\rbrack=H_\alpha\cr
\lbrack X_\alpha,X_\beta\rbrack=\pm(r+1)X_{\alpha+\beta}
\end{gathered}
$$

$\alpha+\beta$ 가 근도 $0$ 도 아니면 $\lbrack X_\alpha,X_\beta\rbrack=0$ 이다. 쌍대근 전체도 근계를 이루고 $H_1,\dots,H_n$ 이 그 단순근이므로, $H_\alpha$ 는 $H_i$ 들의 정수 계수 결합이다[^1]. 따라서 모든 계수가 정수다.

Chevalley 기저의 정수 계수 결합 전체 $\mathfrak g_{\mathbb Z}$ 는 괄호에 닫힌 $\mathbb Z$ 위의 Lie 대수다. 임의의 체 $K$ 에 대해 $\mathfrak g_K=\mathfrak g_{\mathbb Z}\otimes_{\mathbb Z}K$ 는 같은 괄호 규칙을 갖는 $K$ 위의 Lie 대수다. $\mathfrak{sl}(3)$ 에서 $\mathfrak g_{\mathbb Z}$ 는 성분이 정수이고 대각합이 $0$ 인 행렬 전체이고, $\mathfrak g_{\mathbb F_p}$ 는 $\mathbb F_p$ 위의 $\mathfrak{sl}(3)$ 이다.

## 지수 사상의 정수성

$X_\alpha$ 에 대해 $(\mathrm{ad}\thinspace X_\alpha)^m/m!$ 은 $\mathfrak g_{\mathbb Z}$ 를 $\mathfrak g_{\mathbb Z}$ 로 보낸다[^1]. 근 사슬의 길이가 $4$ 이하이므로 $m\ge 4$ 에서 이 사상은 $0$ 이다.

증명은 근 사슬을 따라 계산한다. $\beta\ne-\alpha$ 이면 사슬을 따라 다음 괄호를 되풀이한다.

$$
\lbrack X_\alpha,X_{\beta+k\alpha}\rbrack=\pm(r+k+1)X_{\beta+(k+1)\alpha}
$$

그러면 다음 등식을 얻는다.

$$
\frac{(\mathrm{ad}\thinspace X_\alpha)^m}{m!}X_\beta=\pm\binom{r+m}{m}X_{\beta+m\alpha}
$$

나머지는 직접 계산한다. $\mathrm{ad}\thinspace X_\alpha$ 는 $H\in\mathfrak h$ 를 $-\alpha(H)X_\alpha$ 로 보내고 $(\mathrm{ad}\thinspace X_\alpha)^2H=0$ 이다. $X_{-\alpha}$ 는 $H_\alpha$ 를 거쳐 $\lbrack X_\alpha,H_\alpha\rbrack=-2X_\alpha$ 로 가므로 $(\mathrm{ad}\thinspace X_\alpha)^2X_{-\alpha}/2=-X_\alpha$ 다. $\mathfrak{sl}(3)$ 에서는 다음 등식이 된다.

$$
\frac12\lbrack E_{12},\lbrack E_{12},E_{21}\rbrack\rbrack=\frac12\lbrack E_{12},H_1\rbrack=-E_{12}
$$

따라서 $t\in\mathbb Z$ 에 대해 다음 사상은 $\mathfrak g_{\mathbb Z}$ 의 자기동형이고, $\mathbb Z$ 를 체 $K$ 로 바꾸어 $t\in K$ 에 대해서도 $\mathfrak g_K$ 의 자기동형이 된다.

$$
x_\alpha(t)=\exp(t\thinspace\mathrm{ad}\thinspace X_\alpha)=\sum t^m\frac{(\mathrm{ad}\thinspace X_\alpha)^m}{m!}
$$

합은 $m=0,1,2,3$ 에 걸친다.

# 활용

- [Chevalley 군](chevalley-groups.md). 유한체 $\mathbb F_q$ 위에서 $x_\alpha(t)$ ($\alpha\in\Phi$, $t\in\mathbb F_q$) 가 생성하는 $\mathfrak g_{\mathbb F_q}$ 의 자기동형군을 Chevalley 군(Chevalley group)이라 한다. 근계마다 $A_n(q),B_n(q),\dots,E_8(q)$ 가 나오고, 몇 개의 작은 경우를 빼면 단순군이다. 이것과 그 뒤틀린 변종이 [유한 단순군 분류](finite-simple-groups.md)의 Lie 형 무한 계열이다[^2]. [대수군](algebraic-groups.md) 문서의 Chevalley 군이 이것이다.
- 양의 표수의 Lie 대수. $\mathfrak g_{\mathbb F_p}$ 는 표수 $p$ 의 체 위의 Lie 대수이고, 그 표현은 복소수 위와 달리 완전가약이 아닐 수 있다. 모듈러 표현론(modular representation theory)이 이 대수와 Chevalley 군의 표현을 다룬다.
- Kostant 의 정수 형식. [보편포락대수](universal-enveloping-algebra.md) 안에서 $X_\alpha^m/m!$ 과 $\binom{H_i}{m}$ 이 생성하는 부분환을 Kostant 의 $\mathbb Z$ 형식(Kostant Z-form)이라 한다. 이것이 $\mathfrak g_{\mathbb Z}$ 의 모든 유한차원 표현에 정수 격자를 주고, 그 격자를 체로 옮겨 Chevalley 군의 표현을 만든다[^2].

[^1]: J. E. Humphreys, *Introduction to Lie Algebras and Representation Theory*, Graduate Texts in Mathematics 9, Springer, 1972, §25. Chevalley 기저의 존재, 구조상수 ±(r+1), 쌍대근계, 지수 사상의 정수성.

[^2]: R. Steinberg, *Lectures on Chevalley Groups*, University Lecture Series 66, American Mathematical Society, 2016 (1967 년 강의록). Chevalley 군의 구성과 단순성, Kostant 의 Z 형식.

# 연관 문서

## 선수지식

- [Cartan 부분대수](cartan-subalgebras.md)
- [근계](root-systems.md)

## 더 알아보기

- [Chevalley 군](chevalley-groups.md)

#algebra #group_theory #linear_algebra

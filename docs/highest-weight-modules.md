# 최고무게 가군

# 개요

**최고무게 가군(highest-weight module)** 은 [Lie 대수](lie-algebras.md)의 가군 가운데 벡터 하나에서 출발해 무게를 내리는 작용만 되풀이하면 전체가 만들어지는 것이다. 대각합이 $0$ 인 $2\times2$ [행렬](matrices.md)들의 Lie 대수 $\mathfrak{sl}(2)$ 에서 $H$ 의 [고윳값](eigenvalues.md)이 $\lambda$ 인 벡터에 $F$ 를 거듭 작용시키면 고윳값이 $\lambda,\lambda-2,\lambda-4,\dots$ 인 벡터가 차례로 나온다. 이 사슬이 어디서 끊겨야 유한차원 표현이 되는지가 문제다. 최고무게 가군은 사슬을 끊지 않은 가장 큰 가군을 먼저 만들고, 그 몫으로 기약표현을 얻는다.

# 직관

$\mathfrak{sl}(2)$ 는 기저 $H,E,F$ 와 괄호 $\lbrack H,E\rbrack=2E$, $\lbrack H,F\rbrack=-2F$, $\lbrack E,F\rbrack=H$ 를 쓴다. 표현 하나에서 $Hv=\lambda v$ 이고 $Ev=0$ 인 벡터 $v$ 를 잡고 $v_k=F^kv$ 로 둔다. $F$ 는 고윳값을 $2$ 내리므로 $Hv_k=(\lambda-2k)v_k$ 다. $E$ 를 작용시키면 $\lbrack E,F\rbrack=H$ 로 $F$ 를 하나씩 왼쪽으로 넘기며 계산하고, $k$ 에 대한 귀납으로 다음 등식이 나온다.

$$
Ev_k=k(\lambda-k+1)\thinspace v_{k-1}
$$

$v_0,v_1,v_2,\dots$ 의 일차결합들은 $H$, $E$, $F$ 를 작용시켜도 그 안에 남는다. 어느 $v_k$ 도 $0$ 이 되라는 조건이 없으면 $v_k$ 가 모두 일차독립이고, 고윳값 $\lambda,\lambda-2,\lambda-4,\dots$ 가 하나씩 있는 무한차원 표현이 된다. $\lambda$ 가 어떤 [복소수](complex-numbers.md)이든 이 표현은 존재한다.

유한차원이려면 어떤 $m\ge1$ 에서 $v_m=0$ 이고 $v_{m-1}\neq0$ 이어야 한다. 그러면 $0=Ev_m=m(\lambda-m+1)v_{m-1}$ 이므로 $\lambda=m-1$ 이다. 곧 $\lambda$ 는 음이 아닌 정수 $n$ 이고 사슬은 $v_0,\dots,v_n$ 의 $n+1$ 개다.

거꾸로 $\lambda=n$ 이면 위 식에서 $Ev_{n+1}=(n+1)(n-n)v_n=0$ 이다. $v_{n+1}$ 은 $v$ 와 같은 꼴, 곧 $E$ 가 죽이는 고유벡터이고 고윳값은 $-n-2$ 다. $v_{n+1},v_{n+2},\dots$ 의 일차결합들이 부분표현을 이루고, 이것으로 나눈 몫은 기저가 $v_0,\dots,v_n$ 인 $n+1$ 차원 표현이다.

$\lambda=0$ 이면 몫은 $1$ 차원 자명표현이다. 무한차원 표현을 먼저 만들고 그 몫으로 유한차원 표현을 얻는 이 계산을, 일반 반단순 Lie 대수에서 $H$ 대신 [Cartan 부분대수](cartan-subalgebras.md)를 쓰고 $E$ 와 $F$ 대신 양근과 음근의 근벡터를 써서 되풀이한 것이 최고무게 가군의 이론이다.

# 정의

## 무게와 최고무게 벡터

$\mathfrak g$ 를 복소 반단순 Lie 대수, $\mathfrak h$ 를 Cartan 부분대수, $\Phi^+$ 를 [근계](root-systems.md) $\Phi$ 의 양근, $\Delta=\lbrace\alpha_1,\dots,\alpha_r\rbrace$ 을 단순근이라 한다. 다음 두 부분대수와 분해를 둔다.

$$
\begin{gathered}
\mathfrak n^{+}=\bigoplus\mathfrak g_\alpha\cr
\mathfrak n^{-}=\bigoplus\mathfrak g_{-\alpha}\cr
\mathfrak g=\mathfrak n^{-}\oplus\mathfrak h\oplus\mathfrak n^{+}
\end{gathered}
$$

두 직합은 모두 $\alpha\in\Phi^+$ 에 걸친다. $\mathfrak b=\mathfrak h\oplus\mathfrak n^{+}$ 을 **Borel 부분대수(Borel subalgebra)** 라 한다. $\mathfrak g$ [가군](modules.md) $V$ 와 $\mu\in\mathfrak h^\ast$ 에 대해, 모든 $h\in\mathfrak h$ 에서 $hv=\mu(h)v$ 인 $v$ 전체 $V_\mu$ 가 **무게공간(weight space)** 이고, $V_\mu\neq0$ 이면 $\mu$ 가 **무게(weight)** 다.

무게에는 [부분순서](partial-orders.md)를 준다. $\mu\le\lambda$ 는 $\lambda-\mu$ 가 단순근의 음이 아닌 정수결합이라는 뜻이다.

$0$ 이 아닌 $v\in V_\lambda$ 가 $\mathfrak n^{+}v=0$ 을 만족하면 $v$ 를 무게 $\lambda$ 의 **최고무게 벡터(highest-weight vector)** 라 한다.

$\mathfrak{sl}(2)$ 에서는 $\mathfrak h=\mathbb CH$, $\mathfrak n^{+}=\mathbb CE$, $\mathfrak n^{-}=\mathbb CF$ 이고, $\mathfrak b$ 는 대각합이 $0$ 인 상삼각행렬 전체다. 무게 $\mu$ 를 수 $\mu(H)$ 로 적는다. 표준 표현 $\mathbb C^2$ 에서 $He_1=e_1$, $He_2=-e_2$ 이므로 무게는 $1$ 과 $-1$ 이고, $Ee_1=0$ 이므로 $e_1$ 이 무게 $1$ 의 최고무게 벡터다. $Ee_2=e_1\ne 0$ 이므로 $e_2$ 는 최고무게 벡터가 아니다.

## 보편포락대수

[보편포락대수](universal-enveloping-algebra.md) $U(\mathfrak g)$ 는 $\mathfrak g$ 의 원소들로 생성되고 관계 $XY-YX=\lbrack X,Y\rbrack$ 만을 갖는 결합대수다. $\mathfrak g$ 가군과 $U(\mathfrak g)$ 가군은 같은 것이다. $U(\mathfrak n^{-})$, $U(\mathfrak b)$ 도 같은 방식으로 정의되고 $U(\mathfrak g)$ 의 부분대수다.

## 최고무게 가군

$\mathfrak g$ 가군 $V$ 가 무게 $\lambda$ 의 최고무게 벡터 $v$ 하나로 생성되면, 곧 $V=U(\mathfrak g)v$ 이면 $V$ 를 최고무게 $\lambda$ 의 **최고무게 가군** 이라 한다.

$\mathfrak{sl}(2)$ 의 $\mathbb C^2$ 는 $Fe_1=e_2$ 이므로 $e_1$ 하나로 생성되고, 최고무게 $1$ 의 최고무게 가군이다. 직관 절에서 $\lambda=n$ 일 때 얻은 $n+1$ 차원 몫도 $v_0$ 이 생성하는 최고무게 $n$ 의 최고무게 가군이다.

## Verma 가군

$\mathbb C_\lambda$ 를 $\mathfrak h$ 가 $\lambda$ 로, $\mathfrak n^{+}$ 이 $0$ 으로 작용하는 $1$ 차원 $\mathfrak b$ 가군이라 하자. **Verma 가군(Verma module)** 은 다음 가군이다.

$$
M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda
$$

$1\otimes1$ 이 무게 $\lambda$ 의 최고무게 벡터이고 $M(\lambda)$ 를 생성한다. 직관 절의 $v_0,v_1,v_2,\dots$ 로 이루어진 무한차원 표현이 $\mathfrak{sl}(2)$ 의 $M(\lambda)$ 다.

# 성질

## 무게 구조

$X\in\mathfrak g_\alpha$, $v\in V_\mu$ 이면 $h(Xv)=X(hv)+\lbrack h,X\rbrack v=(\mu+\alpha)(h)Xv$ 이므로 $\mathfrak g_\alpha V_\mu\subset V_{\mu+\alpha}$ 이다.

Poincaré–Birkhoff–Witt 정리(Poincaré–Birkhoff–Witt theorem)에 따르면, $\mathfrak g$ 의 순서 있는 기저 $X_1,\dots,X_d$ 에 대해 단항식 $X_1^{a_1}\cdots X_d^{a_d}$ 들이 $U(\mathfrak g)$ 의 기저다.

음근마다 근벡터 $F_\beta\in\mathfrak g_{-\beta}$ 를 하나씩 잡는다. 기저를 $\mathfrak n^{-}$, $\mathfrak h$, $\mathfrak n^{+}$ 순으로 놓으면 $U(\mathfrak g)=U(\mathfrak n^{-})U(\mathfrak b)$ 이고, 최고무게 벡터 $v$ 에 대해 $U(\mathfrak b)v=\mathbb Cv$ 다. 그러므로 최고무게 가군 $V$ 는 $F_{\beta_1}\cdots F_{\beta_k}v$ 꼴의 벡터들로 생성되고, 이 벡터의 무게는 $\lambda-\beta_1-\cdots-\beta_k$ 다. 여기서 세 사실이 나온다.

- $V$ 는 $\mu\le\lambda$ 인 무게공간 $V_\mu$ 들의 직합이다.
- $\dim V_\lambda=1$ 이다.
- $\lambda-\mu$ 를 양근의 합으로 쓰는 방법이 유한하므로 각 $V_\mu$ 는 유한차원이다.

## Verma 가군의 보편성

Poincaré–Birkhoff–Witt 정리로 $M(\lambda)$ 는 $U(\mathfrak n^{-})$ 위의 계수 $1$ 인 자유가군이다. $\nu$ 를 양근들의 음이 아닌 정수결합으로 쓰는 방법의 수를 $\mathcal P(\nu)$ 라 한다. $\mathcal P$ 가 **Kostant 분할 함수(Kostant partition function)** 이고, 무게공간의 차원은 다음 등식으로 주어진다.

$$
\dim{M(\lambda)}_{\lambda-\nu}=\mathcal P(\nu)
$$

최고무게 $\lambda$ 의 최고무게 가군 $V$ 와 그 생성원 $v$ 가 있으면 $1\otimes1\mapsto v$ 로 정해지는 전사 가군 사상 $M(\lambda)\to V$ 가 있다. 곧 최고무게 $\lambda$ 의 최고무게 가군은 모두 $M(\lambda)$ 의 몫이다.

## 유일한 단순 몫

$M(\lambda)$ 의 진부분가군 $N$ 은 무게공간의 합이므로, $N$ 의 무게 $\lambda$ 성분이 $0$ 이 아니면 생성원을 포함해 $N=M(\lambda)$ 가 된다. 따라서 진부분가군은 모두 $\lambda$ 가 아닌 무게의 무게공간들의 직합에 들어가고, 진부분가군 전부의 합 $N(\lambda)$ 도 진부분가군이다. $N(\lambda)$ 가 유일한 극대 부분가군이고, 다음 몫이 단순가군이다.

$$
L(\lambda)=M(\lambda)/N(\lambda)
$$

$L(\lambda)\cong L(\mu)$ 이면 $\lambda=\mu$ 이고, 최고무게 벡터를 하나라도 갖는 단순가군은 어떤 $L(\lambda)$ 와 동형이다.

최고무게가 무게 가운데 순서로 가장 큰 것이므로 동형사상이 그것을 보존한다. 단순가군에서는 최고무게 벡터 하나가 전체를 생성하므로 그 가군은 최고무게 가군이고 $M(\lambda)$ 의 단순 몫이다.

## 유한차원 판정

단순근 $\alpha_i$ 마다 $E_i\in\mathfrak g_{\alpha_i}$, $F_i\in\mathfrak g_{-\alpha_i}$, $H_i=\lbrack E_i,F_i\rbrack$ 가 $\mathfrak{sl}(2)$ 의 관계를 만족하게 잡을 수 있다. $\lambda(H_i)=\langle\lambda,\alpha_i^\vee\rangle$ 이다.

$L(\lambda)$ 가 유한차원일 필요충분조건은 모든 $i$ 에 대해 $\langle\lambda,\alpha_i^\vee\rangle\in\mathbb Z_{\ge0}$ 라는 것이다[^1].

필요조건은 $L(\lambda)$ 를 $\lbrace E_i,F_i,H_i\rbrace$ 가 생성하는 $\mathfrak{sl}(2)$ 의 표현으로 보면 나온다. 최고무게 벡터 $v$ 는 이 $\mathfrak{sl}(2)$ 에 대해서도 $E_iv=0$ 이고 $H_iv=\langle\lambda,\alpha_i^\vee\rangle v$ 이므로, 직관 절의 계산대로 이 값이 음이 아닌 정수여야 한다.

충분조건의 증명은 세 단계다. $n_i=\langle\lambda,\alpha_i^\vee\rangle$ 이면 직관 절의 계산으로 $E_iF_i^{n_i+1}v=0$ 이다. $j\neq i$ 이면 $\alpha_j-\alpha_i$ 가 근이 아니므로 $\lbrack E_j,F_i\rbrack=0$ 이고 $E_jF_i^{n_i+1}v=0$ 이다.

그래서 $F_i^{n_i+1}v$ 는 최고무게 벡터가 되어 진부분가군을 생성하고 $L(\lambda)$ 에서 $0$ 이다. 이로부터 $E_i,F_i$ 가 $L(\lambda)$ 위에서 국소 멱영으로 작용하고, 무게의 집합이 단순 반사들, 따라서 [Weyl 군](weyl-groups.md) $W$ 에 대해 불변이다. $\lambda$ 이하의 지배적 무게는 유한 개이고 모든 $W$ 궤도가 지배적 무게를 하나 포함하므로 무게가 유한 개이고, 무게공간이 유한차원이므로 $L(\lambda)$ 가 유한차원이다.

이 판정과 유한차원 표현이 기약표현의 직합이라는 [Weyl 완전가약성 정리](weyl-complete-reducibility.md)를 합하면, 유한차원 표현의 기약 성분이 지배적 정수 무게와 일대일로 대응한다는 최고무게 정리(theorem of the highest weight)가 된다.

## sl₂ 의 Verma 가군

$\mathfrak{sl}(2)$ 에서 $\lambda\notin\mathbb Z_{\ge0}$ 이면 직관 절의 식의 계수 $k(\lambda-k+1)$ 이 $k\ge1$ 에서 $0$ 이 되지 않으므로 $v_0$ 이외의 최고무게 벡터가 없고 $M(\lambda)$ 는 단순하다. $\lambda=n\in\mathbb Z_{\ge0}$ 이면 $N(n)$ 은 $v_{n+1}$ 이 생성하는 부분가군이고 $M(-n-2)$ 와 동형이다. 그래서 다음 짧은 [완전열](exact-sequences.md)이 있다.

$$
0\to M(-n-2)\to M(n)\to L(n)\to0
$$

# 활용

- [Weyl 지표 공식](weyl-character-formula.md)은 $L(\lambda)$ 의 무게공간 차원을 준다. 대수적 증명은 $\mathrm{ch}\thinspace M(\lambda)$ 가 $e^\lambda$ 를 모든 양근 $\alpha$ 에 걸친 $1-e^{-\alpha}$ 의 곱으로 나눈 값이라는 데서 출발해, $L(\lambda)$ 의 지표를 Verma 가군 지표의 교대합으로 쓴다.
- [범주 O](category-o.md)는 $\lambda$ 가 지배적 정수 무게가 아닌 경우까지 포함해 $M(\lambda)$ 와 $L(\lambda)$ 를 대상으로 하는 범주다. 조성 중복도 $\lbrack M(\mu):L(\lambda)\rbrack$ 를 [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)이 계산한다.
- [아핀 Lie 대수](affine-lie-algebras.md)와 [Virasoro 대수](virasoro-algebra.md)에서도 Cartan 부분대수와 양근을 같은 방식으로 정해 Verma 가군과 그 단순 몫을 정의한다. [정점작용소대수](vertex-operator-algebras.md)와 등각장론의 표현이 이 가군들로 기술된다.
- 양자역학의 각운동량에서 스핀 $j$ 의 상태 공간은 $\mathfrak{sl}(2)$ 의 $L(2j)$ 이고, 최고무게 벡터가 자기양자수 $m=j$ 인 상태다.

[^1]: J. Humphreys, *Introduction to Lie Algebras and Representation Theory* (1972), 17 절(보편포락대수와 Poincaré–Birkhoff–Witt 정리), 20 절(최고무게 벡터와 Verma 가군), 21 절(유한차원 판정).

# 연관 문서

## 선수지식

- [근계](root-systems.md)
- [보편포락대수](universal-enveloping-algebra.md)

## 더 알아보기

- [Harish-Chandra 동형](harish-chandra-isomorphism.md)
- [Weyl 지표 공식](weyl-character-formula.md)
- [범주 O](category-o.md)

#algebra #group_theory #linear_algebra

# Chabauty–Kim 방법

# 개요

**Chabauty–Kim 방법(Chabauty–Kim method)** 은 곡선 위의 유리점을 $p$ 진 함수의 영점 안에 가둬 유리점이 유한 개임을 보이고 그 점들을 찾는 방법이다. 종수 $3$ 인 곡선 $X_{\mathrm s}(13)$ 은 [Jacobi 다양체](jacobian-variety.md)의 계수가 $3$ 이어서, 계수가 종수보다 작아야 쓸 수 있는 [Chabauty 방법](chabauty-method.md)으로는 유리점을 가둘 수 없다. Chabauty–Kim 방법은 Jacobi 다양체 대신 곡선의 단일값 기본군을 깊이 $2$ 까지 써서 계수가 종수 이상인 곡선까지 다루고, 이 곡선의 유리점을 모두 결정한다.

# 직관

종수 $3$ 인 곡선 $X_{\mathrm s}(13)$ 의 Jacobi 다양체 $J$ 의 계수는 $r=3$ 이라 [Chabauty 방법](chabauty-method.md)의 조건 $r\lt g$ 가 성립하지 않는다. Chabauty 방법은 $J(\mathbb Q)$ 의 $p$ 진 폐포가 $J(\mathbb Q_p)$ 안에서 차원 $r$ 이라는 것만 쓴다. 차원 $g$ 인 공간 안의 차원 $r$ 부분군 위에서 소멸하는 정칙 $1$ 형식은 $r\lt g$ 이면 있고, 그 형식의 적분이 유리점을 가두는 함수가 된다. Jacobi 다양체는 곡선의 기본군에서 아벨 몫만 남긴 것이므로, 아벨 몫에서 나오는 정보를 다 쓰면 거기서 멈춘다.

기본군의 하강 중심열(lower central series)에서 둘째 단계까지 남기면 새로 생기는 좌표는 $1$ 형식 두 개의 이중 반복 [Coleman 적분](coleman-integration.md)이다. 이 좌표는 아벨 좌표의 이차식으로 정해지지 않으므로 조건을 더 놓을 수 있다. 조건은 [p 진 높이](p-adic-height.md)에서 온다. 점 $x$ 에 인자 $\lbrack(x)-(b)\rbrack$ 를 대응시키고 그 $p$ 진 높이를 두 가지로 적는다.

- 전역으로 보면 $p$ 진 높이는 $J(\mathbb Q)\otimes\mathbb Q_p$ 위의 [이차형식](quadratic-forms.md)이라 아벨 좌표만으로 정해진다.
- 국소 분해로 보면 $v=p$ 항은 이중 반복 적분이고, 나머지 자리의 항은 유한 개의 값만 갖는다.

두 표현을 같다고 놓으면 $X(\mathbb Q_p)$ 위의 해석함수 하나가 얻어지고, 유리점은 그 함수가 유한집합 안의 값을 갖는 점에만 있다.

# 정의

## 단일값 기본군

$X$ 가 $\mathbb Q$ 위의 매끄러운 곡선이고 $b\in X(\mathbb Q)$ 다. 유리수체의 절대 Galois 군을 $G_{\mathbb Q}$ 로 쓴다. [기본군](fundamental-group.md)의 [에탈 판](etale-fundamental-group.md)을 $\mathbb Q_p$ 계수로 단일값화(unipotent completion)한 군을 $U$ 로 둔다.

$$
U=\pi_1^{\mathrm{un}}(X_{\bar{\mathbb Q}},b)
$$

$U$ 는 $G_{\mathbb Q}$ 의 작용을 받는다. 하강 중심열을 $U=U^{(1)}\supset U^{(2)}\supset\cdots$ 로 쓰고, $U$ 를 $U^{(n+1)}$ 로 나눈 몫 $U_n$ 을 **깊이 $n$ 의 몫** 이라 한다.

$X$ 가 사영 곡선이면 $U_1$ 은 Jacobi 다양체의 $p$ 진 Tate 가군 $V_pJ$ 다. $X=\mathbb P^1\setminus\lbrace 0,1,\infty\rbrace$ 이면 $U_1=\mathbb Q_p(1)^2$ 이고, $U_2$ 는 $U_1$ 에 교환자 방향 $\mathbb Q_p(2)$ 하나를 더한 $3$ 차원 단일값 군이다.

## Selmer 다양체

$p$ 에서 결정적이고 다른 자리에서 불분기인 국소 조건을 만족하는 연속 코호몰로지 류의 공간을 $H_f^1$ 로 쓴다. "결정적" 은 [p 진 Hodge 이론](p-adic-hodge-theory.md)의 crystalline 조건이다.

$$
\mathrm{Sel_n}(X)=H_f^1(G_{\mathbb Q},U_n)
$$

이 공간은 $\mathbb Q_p$ 위의 아핀 다양체이고, **Selmer 다양체(Selmer variety)** 라 한다.[^1] $n=1$ 이면 [Selmer 군](selmer-tate-shafarevich.md)에 $\mathbb Q_p$ 계수를 준 것이다.

## 단일값 Albanese 사상

유리점과 $p$ 진 점은 같은 국소 코호몰로지 공간으로 보내진다. $\mathbb Q_p$ 의 절대 Galois 군을 $G_{\mathbb Q_p}$ 로 쓰고, 전역 류를 $p$ 에 국소화하는 사상을 $\mathrm{loc_p}$ 로 쓴다.

$$
X(\mathbb Q)\ \longrightarrow\ \mathrm{Sel_n}(X)\ \xrightarrow{\ \mathrm{loc_p}\ }\ H_f^1(G_{\mathbb Q_p},U_n)\ \longleftarrow\ X(\mathbb Q_p)
$$

왼쪽 사상은 유리점에 [Galois 코호몰로지](galois-cohomology.md) 류를 대응시킨다. 오른쪽 사상 $j_n$ 이 **단일값 Albanese 사상(unipotent Albanese map)** 이고, 그 좌표가 깊이 $n$ 까지의 반복 Coleman 적분으로 적힌다. 유리점은 두 사상의 상이 $H_f^1(G_{\mathbb Q_p},U_n)$ 안에서 만나는 곳에 놓인다.

$X=\mathbb P^1\setminus\lbrace 0,1,\infty\rbrace$ 이고 $b$ 를 접기저점으로 두면, $j_1(z)$ 의 좌표는 $p$ 진 로그 $\log z$ 와 $\log(1-z)$ 이고, $j_2(z)$ 에는 $p$ 진 이중로그 $\mathrm{Li_2}(z)$ 가 더해진다.

## Kim 의 절단

$\mathrm{loc_p}$ 의 상을 $j_n$ 으로 당긴 $p$ 진 점의 집합을 $\mathcal K_n$ 으로 쓴다.

$$
\mathcal K_n=j_n^{-1}\bigl(\mathrm{loc_p}(\mathrm{Sel_n}(X))\bigr)
$$

이것을 **깊이 $n$ 의 절단** 이라 한다. 유리점은 두 경로로 같은 류에 가므로 정의에서 $X(\mathbb Q)\subseteq\mathcal K_n$ 이다. $\mathcal K_1$ 은 Chabauty 방법의 영점집합이다.

# 성질

## 차원 조건

Kim 의 차원 정리는 다음 진술이다. Selmer 다양체의 차원이 국소 공간의 차원보다 작은 다음 부등식이 성립하면 $\mathcal K_n$ 이 유한하다.[^1]

$$
\dim\mathrm{Sel_n}(X)\lt\dim H_f^1(G_{\mathbb Q_p},U_n)
$$

*증명의 요지.* 차원 조건 때문에 $\mathrm{loc_p}$ 의 상은 국소 공간의 진부분다양체 안에 들어간다. 그래서 그 상 위에서는 소멸하지만 $0$ 이 아닌 [정칙함수](holomorphic-functions.md)가 있다. 그 함수를 $j_n$ 으로 당기면 $X(\mathbb Q_p)$ 위의 $p$ 진 해석함수가 되고, $\mathcal K_n$ 은 그 영점 안에 든다. 잔차 원판(residue disc)마다 이 함수가 영점을 유한 개만 가지므로 전체도 유한하다. ∎

깊이가 커지면 조건이 늘어나므로 절단 $\mathcal K_n$ 은 작아지거나 그대로다.

## 깊이 1

$U_1=V_pJ$ 에서 Selmer 다양체의 차원은 $r$ 이고 국소 공간의 차원은 $g$ 다. 차원 조건이 $r\lt g$ 이고 $\mathcal K_1$ 이 Chabauty–Coleman 의 영점집합이다.

## 이차 Chabauty

$s$ 를 $J$ 의 Néron–Severi 군(Néron–Severi group)의 계수라 한다. 이차 Chabauty(quadratic Chabauty)의 정리는 다음 진술이다. $r\lt g+s-1$ 이면 $\mathcal K_2$ 가 유한하다.[^2]

*증명의 요지.* 깊이 $2$ 의 좌표 가운데 Néron–Severi 군의 원소가 주는 것들을 $p$ 진 높이로 바꿔 적는다. 전역 높이는 $J(\mathbb Q)\otimes\mathbb Q_p$ 위의 이차형식이라 아벨 좌표 $r$ 개로 정해진다. 국소 분해에서 $v\ne p$ 항은 나쁜 환원 자리마다 유한집합 안의 값을 가지므로, 국소 높이의 이중 적분 표현과 견주면 등식이 나온다. Néron–Severi 군의 원소 가운데 $J$ 의 주편극에서 오는 하나를 빼면 독립인 등식이 $s-1$ 개 늘고, 차원 조건이 $r\lt g+s-1$ 이 된다. ∎

$s=1$ 이면 조건이 깊이 $1$ 과 같아진다. $J$ 가 자기준동형을 많이 가지면 $s$ 가 커지고 조건이 느슨해진다.

## 계산

$1$ 형식의 기저와 Frobenius [행렬](matrices.md)을 [Kedlaya 알고리즘](kedlaya-algorithm.md)으로 구하고, 이중 반복 적분을 그 행렬로 계산한다. 나쁜 자리의 국소 높이가 갖는 유한집합은 각 자리의 모델에서 열거한다. 남은 절차는 $\mathcal K_2$ 의 점 가운데 유리점이 아닌 것을 걸러내는 일이고, [Mordell–Weil 시브](mordell-weil-sieve.md)를 쓴다.

# 활용

- $X_{\mathrm s}(13)$ 의 유리점: 종수 $3$, 계수 $3$ 이라 Chabauty 방법의 조건이 깨지지만 $s=3$ 이어서 $r\lt g+s-1=5$ 가 성립한다. 깊이 $2$ 의 절단과 Mordell–Weil 시브로 유리점 전체를 결정했다.[^3] 이 곡선은 레벨 $13$ 의 분해 Cartan 모듈러 곡선(split Cartan modular curve)이고, 이 결정으로 Serre 의 일양성 문제(uniformity problem)의 분해 Cartan 경우에서 남아 있던 레벨 $13$ 이 처리되었다.
- Siegel 정리(Siegel's theorem): $\mathbb P^1$ 에서 $\lbrace 0,1,\infty\rbrace$ 를 뺀 공간에 이 방법을 적용하면 정수점이 유한하다는 Siegel 정리가 다시 나온다. Kim 이 이 경우로 방법을 처음 제시했다.[^4]
- [모듈러 곡선](modular-curves.md)의 유리점: 종수가 작고 자기준동형이 많은 모듈러 곡선에서 계수가 종수 이상인 경우가 많고, 깊이 $2$ 의 조건이 그런 곡선에 적용된다.

[^1]: M. Kim, "The unipotent Albanese map and Selmer varieties for curves", *Publ. Res. Inst. Math. Sci.* **45** (2009), 89–133. Selmer 다양체의 구성과 차원 조건이 여기 있다.
[^2]: J. Balakrishnan, N. Dogra, "Quadratic Chabauty and rational points I: p-adic heights", *Duke Math. J.* **167** (2018), 1981–2038.
[^3]: J. Balakrishnan, N. Dogra, J. S. Müller, J. Tuitman, J. Vonk, "Explicit Chabauty–Kim for the split Cartan modular curve of level 13", *Ann. of Math.* **189** (2019), 885–944.
[^4]: M. Kim, "The motivic fundamental group of P¹ ∖ {0,1,∞} and the theorem of Siegel", *Invent. Math.* **161** (2005), 629–656.

# 연관 문서

## 선수지식

- [Selmer 군과 Tate–Shafarevich 군](selmer-tate-shafarevich.md)
- [에탈 기본군](etale-fundamental-group.md)
- [p 진 높이](p-adic-height.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #algebra #computation

# 단위분할

# 개요

**단위분할(partition of unity)** 은 [다양체](manifolds.md)의 열린 덮개에 맞춘 매끄러운 함수족으로, 각 함수가 덮개의 한 조각 밖에서 $0$ 이고 모든 함수의 합이 $1$ 이다. 실직선에서 $(-\infty,1)$ 위의 함수 $0$ 과 $(0,\infty)$ 위의 함수 $1$ 을 하나로 합치려 하면, 두 정의가 겹치는 구간에서 어느 쪽을 골라도 고른 경계에서 값이 뛴다. 겹치는 구간에서 한쪽의 무게를 매끄럽게 줄이고 다른 쪽의 무게를 늘려 섞으면 어디서나 매끄러운 함수 하나로 합쳐진다.

# 직관

$M=\mathbb R$ 을 두 열린 집합 $U_1=(-\infty,1)$ 과 $U_2=(0,\infty)$ 로 덮는다. $U_1$ 에서 $f_1=0$, $U_2$ 에서 $f_2=1$ 로 정의하고 이 둘을 $\mathbb R$ 전체의 함수 하나로 합치려 한다. 겹치는 구간 $(0,1)$ 에서 두 값이 다르므로 한쪽을 골라야 하는데, 어느 쪽을 골라도 고르는 경계에서 값이 $0$ 에서 $1$ 로 뛴다.

고르는 대신 섞는다. 겹치는 구간에서 $f_1$ 의 무게를 $1$ 에서 $0$ 으로 줄이고 $f_2$ 의 무게를 $0$ 에서 $1$ 로 늘리는 매끄러운 함수 $\rho_1,\rho_2$ 를 찾아 $\rho_1+\rho_2=1$ 로 맞추면, $\rho_1f_1+\rho_2f_2$ 는 $\rho_2=0$ 인 곳에서 $f_1$ 과 같고 $\rho_1=0$ 인 곳에서 $f_2$ 와 같으며 어디서나 매끄럽다.

그런 함수가 실제로 있다. $x\gt 0$ 에서 $h(x)=e^{-1/x}$ , $x\le 0$ 에서 $h(x)=0$ 으로 두면 $h$ 는 [매끄럽지만 해석적이 아니다](power-series.md). $h(x-1/3)$ 과 $h(2/3-x)$ 가 동시에 $0$ 이 되는 $x$ 는 없으므로 다음 두 함수가 매끄럽다.

$$
\begin{gathered}
\rho_2(x)=\frac{h(x-\frac13)}{h(x-\frac13)+h(\frac23-x)}\cr
\rho_1=1-\rho_2
\end{gathered}
$$

$\rho_2$ 는 $x\le 1/3$ 에서 $0$, $x\ge 2/3$ 에서 $1$ 이다. 섞은 함수는 $x\le 1/3$ 에서 $0$, $x\ge 2/3$ 에서 $1$ 이고 그 사이에서 매끄럽게 올라간다. 조각이 여러 개여도 같다. 덮개의 조각마다 무게 함수를 하나씩 두고 합이 $1$ 이 되게 맞춘 것이 단위분할이다.

# 정의

함수 $f\colon M\to\mathbb R$ 의 **지지집합(support)** $\mathrm{supp}\thinspace f$ 는 $f(x)\ne 0$ 인 점들의 집합의 폐포다. 직관 절의 $h$ 는 $x\gt 0$ 에서만 $0$ 이 아니므로 $\mathrm{supp}\thinspace h=\lbrack 0,\infty)$ 다.

$M$ 을 매끄러운 다양체, $\lbrace U_\alpha\rbrace$ $(\alpha\in A)$ 를 $M$ 의 열린 덮개라 하자. 이 덮개에 **종속된 단위분할(partition of unity subordinate to the cover)** 은 매끄러운 함수 $\rho_\alpha\colon M\to\lbrack 0,1\rbrack$ $(\alpha\in A)$ 의 모임으로서 아래 셋을 만족한다.

1. 모든 $\alpha$ 에서 $\mathrm{supp}\thinspace\rho_\alpha\subseteq U_\alpha$ 다.
2. 각 점에 근방이 있어 그 근방과 만나는 $\mathrm{supp}\thinspace\rho_\alpha$ 가 유한 개다.
3. 모든 $x\in M$ 에서 $\rho_\alpha(x)$ 들의 합이 $1$ 이다.

조건 2 를 만족하는 지지집합의 모임을 국소유한(locally finite)이라 하고, 이 조건으로 조건 3 의 합이 각 점에서 유한합이 된다.

직관 절의 덮개 $U_1=(-\infty,1)$, $U_2=(0,\infty)$ 에서 $\mathrm{supp}\thinspace\rho_1=(-\infty,2/3\rbrack\subseteq U_1$ 이고 $\mathrm{supp}\thinspace\rho_2=\lbrack 1/3,\infty)\subseteq U_2$ 이며 $\rho_1+\rho_2=1$ 이므로, $\lbrace\rho_1,\rho_2\rbrace$ 는 이 덮개에 종속된 단위분할이다. 전이 구간을 $\lbrack 0,1\rbrack$ 로 잡으면 $\rho_2$ 의 지지집합이 $\lbrack 0,\infty)$ 가 되어 $U_2$ 에 들어가지 않는다.

# 성질

## 존재

$M$ 이 매끄러운 다양체이면 $M$ 의 모든 열린 덮개에 종속된 단위분할이 존재한다[^1].

증명은 세 단계다. 만들 함수들은 양수인 영역이 모여 $M$ 을 덮어야 하고, 각자의 지지집합은 덮개의 한 조각 안에 들어가야 한다. 그래서 먼저 $\mathbb R^n$ 에서 닫힌 공 $\overline B_r$ 위에서 양수이고 $B_{2r}$ 밖에서 $0$ 인 매끄러운 함수를 만든다. 직관 절의 $h$ 로 $\psi(x)=h(4r^2-\Vert x\Vert^2)$ 로 두면 된다.

다음으로 다양체는 Hausdorff 이고 [국소 콤팩트](compactness.md)이며 제2가산이므로 [파라콤팩트 공간](paracompact-spaces.md)이다. 그래서 주어진 덮개를 좌표 공으로 된 국소유한 세분으로 바꿀 수 있고, 이때 각 점이 어느 작은 공 $\overline B_r$ 안에 들도록 잡는다. 공마다 위의 함수를 옮겨 놓으면, 지지집합이 세분의 한 조각 안에 들고 양수인 영역들이 $M$ 을 덮는다. 세분의 조각마다 그것을 품는 원래 조각 $U_\alpha$ 를 하나 골라, 같은 $U_\alpha$ 에 배정된 함수들을 더해 $\psi_\alpha$ 로 둔다. 세분이 국소유한하므로 이 합은 매끄럽다. 끝으로 $\psi_\alpha$ 전체의 합 $\Psi$ 는 국소유한합이고, 양수인 영역들이 $M$ 을 덮으므로 각 점에서 양수다. 그러니 $\rho_\alpha=\psi_\alpha/\Psi$ 로 정규화할 수 있다.

## bump 함수의 존재

$K\subseteq U\subseteq M$ 에서 $K$ 가 닫힌 집합이고 $U$ 가 열린 집합이면, $K$ 에서 값이 $1$ 이고 $U$ 밖에서 $0$ 인 매끄러운 함수 $\chi\colon M\to\lbrack 0,1\rbrack$ 이 존재한다. 덮개 $\lbrace U,M\setminus K\rbrace$ 에 종속된 단위분할 $\lbrace\rho_U,\rho_0\rbrace$ 를 잡고 $\chi=\rho_U$ 로 두면 된다. 이 함수를 bump 함수(bump function)라 한다.

## 실해석함수의 제약

$M$ 이 연결이고 덮개의 조각이 모두 $M$ 의 진부분집합이면, $\rho_\alpha$ 들을 실해석함수로 잡을 수 없다. 실해석함수가 공집합이 아닌 열린 집합에서 $0$ 이면 연결된 정의역 전체에서 $0$ 이므로, 지지집합이 진부분집합인 해석함수는 연결 다양체에서 $0$ 뿐이다. 매끄러운 함수로는 단위분할을 만들 수 있는데, 직관 절의 $h$ 처럼 원점에서 모든 계의 도함수가 $0$ 인데도 $0$ 이 아닌 함수가 있기 때문이다.

## 국소 조건의 전역화

볼록 결합에 대해 닫힌 조건이면, 열린 집합마다 그 조건을 만족하는 대상을 단위분할로 섞어 $M$ 전체에서 그 조건을 만족하는 대상을 만들 수 있다. 각 $U_\alpha$ 에서 조건을 만족하는 대상 $s_\alpha$ 를 잡고 $s$ 를 $\rho_\alpha s_\alpha$ 들의 합으로 두면, 조건이 볼록 결합에 닫혀 있을 때 $s$ 도 그 조건을 만족한다. 양의 정부호성, 접속의 Leibniz 규칙, 측도의 양수성이 그런 조건이다. 볼록성이 없는 조건은 이 방법으로 옮기지 못한다. 어디서도 $0$ 이 아닌 [벡터장](vector-fields.md)의 존재가 그런 경우이고, 2 차원 구면에는 그런 벡터장이 없다([털난 공 정리](hairy-ball-theorem.md)).

# 활용

- [Riemann 계량](riemannian-metrics.md)의 존재. 좌표 조각마다 유클리드 내적을 놓고 단위분할로 가중합하면, 양의 정부호성이 양의 계수 볼록 결합에 닫혀 있으므로 전역 계량이 된다.
- [미분형식](differential-forms.md)의 적분과 Stokes 정리(Stokes' theorem). 단위분할로 형식을 지지집합이 좌표 조각 하나에 드는 형식들의 합으로 쪼개면, 각 형식의 적분은 반공간에서 직접 계산한다.
- [Whitney 매장 정리](whitney-embedding.md). 콤팩트 다양체를 좌표 조각 $k$ 개로 덮고 좌표 사상 $\varphi_i$ 와 단위분할 $\rho_i$ 를 잡는다. $\rho_i\varphi_i$ 와 $\rho_i$ 를 모두 성분으로 늘어놓은 사상 $F=(\rho_1\varphi_1,\dots,\rho_k\varphi_k,\rho_1,\dots,\rho_k)$ 가 다양체를 유클리드 공간에 넣는 매장이 된다.
- [de Rham 코호몰로지](de-rham-cohomology.md)의 Mayer–Vietoris 수열. 두 열린 집합의 덮개에 종속된 단위분할로 연결 준동형을 만든다.
- [특성류](characteristic-classes.md)의 계산. [벡터다발](vector-bundles.md)의 접속이 언제나 존재한다는 사실이 단위분할에서 나오고, 그 접속의 곡률로 Chern 형식(Chern form)을 적는다.

[^1]: J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed., Springer, 2013, 1 장과 2 장. 1 장에서 다양체가 파라콤팩트임(국소유한 세분)을, 2 장에서 bump 함수의 구성과 단위분할의 존재를 다룬다.

# 연관 문서

## 선수지식

- [다양체](manifolds.md)
- [파라콤팩트 공간](paracompact-spaces.md)

## 더 알아보기

- [Whitney 매장 정리](whitney-embedding.md)
- [Ehresmann 정리](ehresmann-theorem.md)

#differential_geometry #topology #analysis

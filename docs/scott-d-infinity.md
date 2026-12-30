# Scott 의 D∞ 모형

# 개요

**Scott 의 D∞ 모형(Scott's D-infinity model)** 은 원소 하나하나를 그 공간 전체 위의 함수로도 읽을 수 있는 수학적 공간이다. [Lambda calculus](lambda-calculus.md)의 항 $\lambda x.\thinspace xx$ 는 인자를 자기 자신에 적용하므로, 이 항에 뜻을 주려면 집합 $D$ 와 $D$ 에서 $D$ 로 가는 함수 전체가 일대일로 대응해야 하는데 원소가 둘 이상인 집합에서는 대각선 논법으로 그런 대응이 없다. Scott 은 모든 함수 대신 연속 사상만 세고 유한 단계의 근사를 이어 극한을 잡아, $D_\infty\cong\lbrack D_\infty\to D_\infty\rbrack$ 인 공간을 만들었다.

# 직관

Lambda calculus 의 항 $\lambda x.\thinspace xx$ 는 인자 $x$ 를 $x$ 자신에 적용한다. 이 항에 집합론의 뜻을 주려면 집합 $D$ 의 원소가 각자 $D$ 에서 $D$ 로 가는 함수여야 하고, $D$ 와 함수 전체의 집합 $D^D$ 사이에 일대일 대응이 있어야 한다. 원소가 둘 이상이면 $D^D$ 는 적어도 $D$ 의 부분집합 전체만큼 크다. 그런데 Cantor 정리로 부분집합 전체는 $D$ 보다 크므로 그런 대응은 없다.

함수를 [영역 이론](domain-theory.md)의 Scott 연속(Scott-continuous) 사상으로 줄이면 사정이 달라진다. 두 원소 $\bot\sqsubseteq\top$ 로 된 cpo(complete partial order) $D_0$ 에서 시작한다. 유한한 cpo 에서는 모든 방향집합이 최대원을 가지므로 단조 사상(monotone map)이 곧 Scott 연속 사상이다. $D_0$ 위의 사상 네 개 가운데 $\bot$ 과 $\top$ 을 맞바꾸는 사상만 단조가 아니다. 그래서 남는 상수 $\bot$, 항등, 상수 $\top$ 셋이 $D_1=\lbrack D_0\to D_0\rbrack$ 이다.

$D_2=\lbrack D_1\to D_1\rbrack$ 은 세 원소 사슬 위의 단조 사상 $10$ 개다. $D_0$ 의 원소 $x$ 를 상수 사상으로 보면 $D_0$ 가 $D_1$ 안에 들어간다. $D_1$ 을 $D_2$ 에 넣을 때는 상수 사상을 쓰지 않는다. $f\in D_1$ 에 대해, 인자 $g\in D_1$ 을 $g(\bot)$ 으로 $D_0$ 에 내리고, $f$ 를 적용하고, 상수 사상으로 다시 올린 사상을 쓴다. 정의 절의 $e_1$ 이 이것이다.

각 $D_{n+1}$ 은 $D_n$ 위의 사상 공간이고 $D_n$ 을 부분으로 포함한다. 정의 절에서 이 포함들을 끝까지 이어 붙인 공간 $D_\infty$ 를 만들고, $D_\infty$ 위의 연속 사상 공간이 다시 $D_\infty$ 와 같아짐을 보인다.

# 정의

## Scott 위상

cpo $D$ 의 부분집합 $U$ 가 다음 두 조건을 만족하면 **Scott 열린집합(Scott open set)** 이라 한다.

- $x\in U$ 이고 $x\sqsubseteq y$ 이면 $y\in U$ 다.
- 방향집합(directed set) $A$ 의 상한이 $U$ 에 속하면 $A\cap U\ne\varnothing$ 이다.

Scott 열린집합 전체가 **Scott 위상(Scott topology)** 이다. 둘째 조건은 극한에서 관측되는 성질이 유한 단계 근사에서 이미 관측된다는 뜻이다. 직관 절의 $D_0$ 에서 Scott 열린집합은 $\varnothing$, $\lbrace\top\rbrace$, $\lbrace\bot,\top\rbrace$ 셋이다. $\lbrace\bot\rbrace$ 는 $\bot\sqsubseteq\top$ 인데 $\top$ 을 포함하지 않아 첫째 조건을 어긴다.

## 사상 공간

두 cpo $D,E$ 사이의 Scott 연속 사상 전체를 $\lbrack D\to E\rbrack$ 라 쓰고 점마다 비교하는 순서 $f\sqsubseteq g\iff\forall x\thinspace f(x)\sqsubseteq g(x)$ 를 준다. $D_1=\lbrack D_0\to D_0\rbrack$ 의 세 원소는 이 순서로 상수 $\bot$ $\sqsubseteq$ 항등 $\sqsubseteq$ 상수 $\top$ 이다.

## 매장과 사영의 쌍

연속 사상의 쌍 $e:D\to E$, $p:E\to D$ 가 다음을 만족하면 **매장 사영 쌍(embedding-projection pair)** 이라 한다.

$$
p\circ e=\mathrm{id}\_D,\qquad e\circ p\sqsubseteq\mathrm{id}\_E
$$

$e$ 는 $D$ 를 $E$ 안에 넣고, $p$ 는 $E$ 의 원소를 $D$ 에서 가장 가까운 아래쪽 근사로 보낸다. $D_0$ 와 $D_1$ 에서 $e(x)$ 를 상수 사상 $x$, $p(f)$ 를 $f(\bot)$ 로 두면 매장 사영 쌍이다. $f$ 가 항등 사상이면 $p(f)=\bot$ 이므로 $e(p(f))$ 는 상수 $\bot$ 이고, 이것은 항등보다 아래다.

## D∞ 의 구성

$D_0$ 를 cpo 로 두고 $D_{n+1}=\lbrack D_n\to D_n\rbrack$ 이라 한다. 매장 사영 쌍 $(e_n,p_n):D_n\rightleftarrows D_{n+1}$ 을 귀납으로 정한다.

$$
e_0(x)=\lambda y.\thinspace x,\qquad p_0(f)=f(\bot)
$$

$$
e_{n+1}(f)=e_n\circ f\circ p_n,\qquad p_{n+1}(g)=p_n\circ g\circ e_n
$$

$D_\infty$ 는 $p_n(x_{n+1})=x_n$ 을 모든 $n$ 에서 만족하는 열 $(x_0,x_1,x_2,\dots)$ 전체이고, 순서는 성분마다 비교한다. 이것을 사영들의 **역극한(inverse limit)** 이라 한다. $D_0=\lbrace\bot,\top\rbrace$ 이면 $x_0=\top$ 에서 시작해 $x_{n+1}=e_n(x_n)$ 으로 잡은 열은 $p_n(e_n(x_n))=x_n$ 이므로 $D_\infty$ 의 원소다. Scott 은 1969 년에 이 모형을 찾았고, 그 구성은 1972 년 논문에 실렸다[^3][^1]. 원 논문은 cpo 대신 연속 격자(continuous lattice) 위에서 구성했다.

$D_n$ 과 $D_\infty$ 사이의 표준 사상을 정한다. 사영은 $p_{\infty,n}(x)=x_n$ 이다. 매장 $e_{n,\infty}(x)$ 는 $m$ 번째 성분이 다음과 같은 열이다. $m\lt n$ 이면 $p_m\circ\cdots\circ p_{n-1}(x)$, $m=n$ 이면 $x$, $m\gt n$ 이면 $e_{m-1}\circ\cdots\circ e_n(x)$ 다.

# 성질

## 사상 공간의 완비성

방향집합 $F\subseteq\lbrack D\to E\rbrack$ 의 상한은 점마다 $(\bigsqcup F)(x)=\bigsqcup_{f\in F}f(x)$ 로 잡는다. 이 사상은 방향 상한(supremum)의 순서를 바꿔도 값이 같으므로 연속이다. 최소원(least element)은 상수 $\bot$ 이다. 그래서 $\lbrack D\to E\rbrack$ 는 cpo 다.

## 연속성과 위상

두 cpo 사이의 사상이 Scott 연속인 것과 Scott 위상에 대해 연속인 것이 동치다.

증명은 다음과 같다. Scott 연속 사상의 열린집합 역상이 두 조건을 만족함을 직접 확인한다. 역으로, Scott 위상의 특수화 순서(specialization order)는 원래 순서 $\sqsubseteq$ 이므로 위상적으로 연속인 사상 $f$ 는 단조다. 단조성으로 방향집합 $A$ 에 대해 $\bigsqcup f(A)\sqsubseteq f(\bigsqcup A)$ 이다. $u=\bigsqcup f(A)$ 로 두고 $f(\bigsqcup A)\not\sqsubseteq u$ 라 하자. 열린집합 $\lbrace z:z\not\sqsubseteq u\rbrace$ 의 역상이 $\bigsqcup A$ 를 담으므로 어떤 $a\in A$ 도 담는다. 그러면 $f(a)\not\sqsubseteq u$ 인데, 이는 $u$ 가 상한이라는 것과 모순이다.

## 고정점 방정식의 해

Scott 정리. 어떤 cpo $D_0$ 에서 시작해도 $D_\infty\cong\lbrack D_\infty\to D_\infty\rbrack$ 이다. $D_0$ 가 원소를 둘 이상 가지면 $D_\infty$ 도 원소를 둘 이상 가진다[^1].

증명은 다음과 같다. $x\in D_\infty$ 를 사상으로 보는 적용을 다음으로 정한다.

$$
x\cdot y=\bigsqcup_{n}e_{n,\infty}\bigl(x_{n+1}(y_n)\bigr)
$$

$x_{n+1}$ 은 $D_n$ 위의 사상이고 $y_n$ 은 $y$ 의 $n$ 번째 성분이므로 $x_{n+1}(y_n)$ 은 $D_n$ 의 원소다. 그래서 $e_{n,\infty}$ 로 $D_\infty$ 에 올린 뒤에 상한을 잡는다. 우변의 열은 $n$ 에 대해 증가하므로 상한이 있고, $x\mapsto(y\mapsto x\cdot y)$ 가 $D_\infty$ 에서 $\lbrack D_\infty\to D_\infty\rbrack$ 로 가는 연속 사상이다. 역사상은 연속 사상 $f$ 에 $f_{n+1}=p_{\infty,n}\circ f\circ e_{n,\infty}$ 인 열을 대응시킨다.

두 사상의 합성이 항등인 것은 $D_\infty$ 위의 사상 $e_{n,\infty}\circ p_{\infty,n}$ 이 $n$ 에 대해 증가하고, 그 상한이 $\mathrm{id}\_{D_\infty}$ 이기 때문이다.

## λ 모형

$D_\infty\cong\lbrack D_\infty\to D_\infty\rbrack$ 를 써서 Lambda calculus 의 항에 값을 준다. 변수에 $D_\infty$ 의 원소를 배정하는 환경(environment) $\rho$ 에서 항 $M$ 의 값을 $\lbrack\thinspace M\thinspace\rbrack\_\rho\in D_\infty$ 로 쓴다. 적용의 값은 위의 $x\cdot y$ 다. 추상 $\lambda x.\thinspace M$ 의 값은 연속 사상 $d\mapsto\lbrack\thinspace M\thinspace\rbrack\_{\rho\lbrack x\mapsto d\rbrack}$ 을 동형 $\lbrack D_\infty\to D_\infty\rbrack\cong D_\infty$ 으로 옮긴 원소다. $\beta$ -축약과 $\eta$ -변환으로 같아지는 항은 같은 값을 받는다.

항이 $\lambda x_1\dots x_k.\thinspace y\thinspace N_1\cdots N_m$ 꼴로 축약되면 머리 정규형(head normal form)을 가진다고 한다. 항의 Böhm 나무(Böhm tree)는 머리 정규형의 머리를 마디로 두고 각 $N_i$ 의 Böhm 나무를 자식으로 붙인 나무이고, 머리 정규형이 없는 항의 나무는 $\bot$ 하나다.

Hyland–Wadsworth 정리(Hyland–Wadsworth theorem). 두 닫힌 항이 $D_\infty$ 에서 같은 값을 받는 것과, 두 항의 Böhm 나무가 무한 $\eta$ 확장(infinite η-expansion)까지 같은 것이 동치다[^2].

머리 정규형이 없는 항의 Böhm 나무는 모두 $\bot$ 이므로, 그런 항은 모두 최소원 $\bot$ 으로 간다. $(\lambda x.\thinspace xx)(\lambda x.\thinspace xx)$ 가 그런 항이다.

# 활용

- 재귀적 자료형(recursive data type). $D\cong\lbrack D\to D\rbrack$ 에 쓴 역극한 방법은 다른 영역 방정식(domain equation)에도 같은 꼴로 쓰인다. 한 점 영역을 $1$, 영역의 분리 합을 $+$, 곱을 $\times$ 로 쓰면 $D\cong 1+D\times D$ 의 해가 이진 트리의 영역이고, 원소 영역 $A$ 위의 리스트는 $L\cong 1+A\times L$ 의 해다. 자료형의 표시적 의미(denotational semantics)가 이런 해로 정해진다.
- 고정점 결합자(fixed-point combinator). $Y=\lambda f.\thinspace(\lambda x.\thinspace f(xx))(\lambda x.\thinspace f(xx))$ 의 $D_\infty$ 에서의 값은 영역 이론의 Kleene 고정점 정리(Kleene fixed-point theorem)가 주는 최소 고정점 연산자와 같다.
- 관측 동치(observational equivalence). 두 닫힌 항 $M,N$ 이 $D_\infty$ 에서 같은 값을 받는 것은, 어떤 문맥 $C$ 에 넣어도 $C\lbrack M\rbrack$ 와 $C\lbrack N\rbrack$ 가 둘 다 머리 정규형을 갖거나 둘 다 갖지 않는 것과 같다[^2].

[^1]: D. S. Scott, *Continuous lattices*, Toposes, Algebraic Geometry and Logic, LNM 274 (1972), 97–136, DOI 10.1007/BFb0073967.
[^2]: H. P. Barendregt, *The Lambda Calculus: Its Syntax and Semantics*, 개정판, North-Holland (1984), ISBN 0-444-86748-1, 19장. J. M. E. Hyland, *A syntactic characterization of the equality in some models for the lambda calculus*, J. London Math. Soc. 12 (1976), 361–370. C. P. Wadsworth, *The relation between computational and denotational properties for Scott's D∞-models of the lambda-calculus*, SIAM J. Comput. 5 (1976), 488–521, DOI 10.1137/0205036.
[^3]: D. S. Scott, *Lambda calculus: some models, some philosophy*, The Kleene Symposium, North-Holland (1980), 223–265, DOI 10.1016/S0049-237X(08)71262-X.

# 연관 문서

## 선수지식

- [영역 이론](domain-theory.md)
- [Lambda calculus](lambda-calculus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #logic #computation

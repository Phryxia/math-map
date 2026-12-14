# 협상 집합

# 개요

**협상 집합(bargaining set)** 은 협력 게임에서 어떤 참가자의 항의에도 상대가 맞받아칠 수 있는 배분을 모은 집합이다. 세 사람 가운데 아무 둘이나 함께하면 $1$ 을 벌고 혼자서는 $0$ 을 버는 게임에서는, 어떻게 나누어도 몫의 합이 $1$ 보다 작은 두 사람이 있어 둘이 따로 나가면 더 받는다. 어느 무리도 따로 나가서 더 벌 수 없는 배분이 하나도 없으므로 그런 배분으로는 답을 고를 수 없다.

협상 집합은 따로 나가자는 제안을 항의로, 상대가 다른 사람을 붙잡아 자기 몫을 지키는 제안을 맞항의로 두고, 모든 항의에 맞항의가 있는 배분을 고른다.

# 직관

세 사람이 $(1/2,1/2,0)$ 으로 나누었다. 사람 $3$ 이 사람 $2$ 에게 "둘이 나가서 너 $0.6$, 나 $0.4$ 로 나누자" 고 제안한다. 사람 $1$ 이 사람 $2$ 를 지키려면 $3$ 없이 $2$ 와 함께 $2$ 에게 $0.6$ 이상을 주고 자기 몫 $1/2$ 을 지켜야 하는데, 합이 $1.1$ 이어서 $1$ 을 넘는다.

사람 $1$ 이 혼자 남으면 $0$ 이다. 사람 $3$ 의 제안에 사람 $1$ 이 맞설 방법이 없다.

$(1/3,1/3,1/3)$ 에서는 사정이 다르다. 사람 $1$ 이 사람 $3$ 에게 "둘이 나가서 $1/2$ 씩 나누자" 고 하면, 사람 $2$ 는 사람 $3$ 에게 $1/2$ 을 주고 남는 $1/2$ 을 자기가 갖는 제안을 할 수 있다. 사람 $2$ 는 지금 몫 $1/3$ 보다 적게 받지 않는다. 사람 $1$ 도 $1/3$ 보다 많이 받아야 항의가 되므로 사람 $3$ 에게 약속하는 몫은 언제나 $2/3$ 보다 작다. 그래서 사람 $2$ 는 언제나 $3$ 에게 그만큼을 주고도 $1/3$ 이상을 지킬 수 있다.

세 몫이 같지 않으면 가장 적게 받는 사람이 가장 많이 받는 사람을 빼고 가운데 사람과 나가자고 할 수 있고, 가장 많이 받는 사람은 자기 몫을 지키며 가운데 사람을 붙잡지 못한다. 그래서 이 게임에서 모든 항의에 맞설 수 있는 배분은 $(1/3,1/3,1/3)$ 하나다.

# 정의

[Nucleolus](nucleolus.md) 문서의 협력 게임 $(N,v)$, 전가(imputation)의 집합 $I(v)$, 불만 $e(S,x)=v(S)-x(S)$ 를 쓴다. 연합 $S$ 와 $y\in\mathbb R^S$ 에 대해 $y$ 의 성분을 모두 더한 값을 $y(S)$ 로 쓴다. $y(S)=v(S)$ 이면 $y$ 를 $S$ 의 실현 가능한 몫이라 한다.

## 항의와 맞항의

전가 $x$ 에서 서로 다른 참가자 $i,j$ 를 본다. $i$ 를 포함하고 $j$ 를 포함하지 않는 연합 $S$ 와 $S$ 의 실현 가능한 몫 $y$ 가 모든 $k\in S$ 에서 $y_k\gt x_k$ 를 만족하면, 쌍 $(y,S)$ 를 $i$ 의 $j$ 에 대한 **항의(objection)** 라 한다.

$j$ 를 포함하고 $i$ 를 포함하지 않는 연합 $T$ 와 $T$ 의 실현 가능한 몫 $z$ 를 본다. $T\cap S$ 의 모든 $k$ 에서 다음이 성립하고,

$$
z_k\ge y_k
$$

$T\setminus S$ 의 모든 $k$ 에서 다음이 성립하면 $(z,T)$ 를 $(y,S)$ 에 대한 **맞항의(counterobjection)** 라 한다.

$$
z_k\ge x_k
$$

맞항의는 항의하는 쪽이 끌어들인 사람에게는 항의가 약속한 몫을, 나머지에게는 지금의 몫을 주면서 $j$ 의 몫도 지킨다. 직관 절의 $(1/3,1/3,1/3)$ 에서 사람 $1$ 의 항의는 $S=\lbrace 1,3\rbrace$, $y=(1/2,1/2)$ 이고, 사람 $2$ 의 맞항의는 $T=\lbrace 2,3\rbrace$, $z=(1/3,2/3)$ 이다.

## 협상 집합

맞항의가 없는 항의를 정당한 항의라 한다. 어느 참가자도 다른 참가자에게 정당한 항의를 갖지 않는 전가 전체의 집합을 **협상 집합** 이라 하고 $\mathcal M(v)$ 로 쓴다[^1]. 직관 절의 다수결 게임에서는 $\mathcal M(v)=\lbrace(1/3,1/3,1/3)\rbrace$ 이다.

## Kernel

$i\ne j$ 에서 $i$ 가 $j$ 없이 얻을 수 있는 가장 큰 불만을 다음과 같이 둔다.

$$
s_{ij}(x)=\max\lbrace e(S,x) : i\in S,\ j\notin S\rbrace
$$

이것을 $i$ 의 $j$ 에 대한 **잉여(surplus)** 라 한다. 모든 $i\ne j$ 에서 다음 둘 가운데 하나가 성립하는 전가 전체의 집합을 **kernel** 이라 하고 $\mathcal K(v)$ 로 쓴다[^2].

- $s_{ij}(x)\le s_{ji}(x)$.
- $x_j=v(\lbrace j\rbrace)$.

$s_{ij}(x)\gt s_{ji}(x)$ 이면 $i$ 가 $j$ 보다 따로 나갈 힘이 크다. Kernel 은 그런 쌍이 있을 때 $j$ 가 혼자 벌 수 있는 몫만 받고 있어서 $i$ 에게 더 넘겨줄 것이 없는 배분이다.

다수결 게임에서 $s_{12}(x)=1-x_1-x_3=x_2$ 이고 $s_{21}(x)=x_1$ 이다. $x_2\gt x_1$ 이면 kernel 조건은 $x_2=0$ 을 요구해 모순이므로 $x_1\ge x_2$ 이고, 같은 계산을 뒤집으면 $x_1=x_2$ 다. 세 쌍에서 모두 같으므로 kernel 도 $\lbrace(1/3,1/3,1/3)\rbrace$ 이다.

# 성질

## 포함관계

$I(v)$ 가 비어 있지 않다고 하자. Nucleolus 를 $\nu(v)$, 핵(core)을 $C(v)$ 로 쓰면 다음 두 포함관계가 성립한다.

$$
\lbrace\nu(v)\rbrace\subseteq\mathcal K(v)\subseteq\mathcal M(v)
$$

$$
C(v)\subseteq\mathcal M(v)
$$

핵의 점에는 항의가 없다. $(y,S)$ 가 항의이면 $v(S)=y(S)\gt x(S)$ 여서 $e(S,x)\gt 0$ 인데, 핵의 점은 모든 불만이 $0$ 이하이기 때문이다.

Nucleolus 가 kernel 에 속하는 것은 Schmeidler 가 보였다[^3]. $s_{ij}(x)\gt s_{ji}(x)$ 이고 $x_j\gt v(\lbrace j\rbrace)$ 이면 $j$ 의 몫에서 작은 $\delta$ 를 $i$ 에게 옮긴다. $i$ 를 포함하고 $j$ 를 포함하지 않는 연합의 불만은 $\delta$ 만큼 줄고, $j$ 를 포함하고 $i$ 를 포함하지 않는 연합의 불만은 $\delta$ 만큼 늘지만 $\delta$ 가 작으면 $s_{ij}(x)$ 보다 작게 남는다. 그래서 불만 벡터가 사전식으로 작아지고, nucleolus 의 정의에 어긋난다. 따라서 kernel 은 비어 있지 않고, 다음 절의 정리에 따라 협상 집합도 비어 있지 않다.

## Davis–Maschler 정리

정리(Davis–Maschler)[^2]. $\mathcal K(v)\subseteq\mathcal M(v)$ 이다.

증명의 요지. $x\in\mathcal K(v)$ 와 $i$ 의 $j$ 에 대한 항의 $(y,S)$ 를 둔다. $x_j=v(\lbrace j\rbrace)$ 이면 $T=\lbrace j\rbrace$, $z_j=x_j$ 가 맞항의다. 아니면 $s_{ji}(x)\ge s_{ij}(x)\ge e(S,x)$ 이므로 $j$ 를 포함하고 $i$ 를 포함하지 않으며 $e(T,x)\ge e(S,x)$ 인 $T$ 가 있다. $S$ 위에서 $y_k\gt x_k$ 이므로 다음이 나온다.

$$
v(T)-x(T)\ge e(S,x)=y(S)-x(S)\ge y(T\cap S)-x(T\cap S)
$$

따라서 $v(T)\ge y(T\cap S)+x(T\setminus S)$ 이다. $T\cap S$ 에 $y$ 를, $T\setminus S$ 에 $x$ 를 주고 남는 $v(T)-y(T\cap S)-x(T\setminus S)\ge 0$ 을 $j$ 에게 더하면 맞항의가 된다.

## 포함이 엄격한 예

Nucleolus 문서의 게임 $v(\lbrace 1,2\rbrace)=v(\lbrace 1,3\rbrace)=2$, $v(N)=3$, 나머지 $0$ 을 본다. $x_3\le 2$ 인 전가에서 $s_{12}(x)=x_2-1$, $s_{21}(x)=-x_2$ 이다. 쌍 $(1,2)$ 의 조건은 $x_2\le 1/2$ 또는 $x_2=0$ 이고, 쌍 $(2,1)$ 의 조건은 $x_2\ge 1/2$ 또는 $x_1=0$ 이다. $x_1=0$ 이면 $x_2\ge 1$ 이어서 첫 조건과 맞지 않으므로 $x_2=1/2$ 이다. 같은 계산으로 $x_3=1/2$ 이다.

$x_3\gt 2$ 이면 $s_{13}(x)=2-x_1-x_2\gt 1$ 이고 $s_{31}(x)=-x_3\lt -2$ 인데 $x_3\gt 0$ 이어서 kernel 조건을 어기고, $x_2\gt 2$ 도 같다. Kernel 은 nucleolus $(2,1/2,1/2)$ 한 점이다. 핵은 $x_2,x_3\in\lbrack 0,1\rbrack$ 인 배분 전체이고 협상 집합에 포함되므로, 협상 집합은 kernel 보다 크다.

## 볼록 게임

모든 연합 $S,T$ 에서 $v(S)+v(T)\le v(S\cup T)+v(S\cap T)$ 인 게임을 볼록 게임이라 한다. 볼록 게임에서는 협상 집합이 핵과 같고 kernel 이 nucleolus 한 점이다[^4].

# 활용

- 핵이 빈 게임의 해. 다수결 게임처럼 어느 배분에서도 따로 나가 더 버는 무리가 있는 게임에서, 협상 집합은 항의와 맞항의의 논리로 배분을 고른다. Aumann 과 Maschler 는 위원회나 연합 형성 실험의 결과를 이 집합과 견주려고 개념을 세웠다[^1].
- Nucleolus 의 근사. Kernel 의 조건은 쌍마다 잉여를 맞추는 것이어서, $s_{ij}\gt s_{ji}$ 인 쌍에서 $j$ 의 몫을 $i$ 에게 옮기는 전이를 되풀이하면 kernel 의 점으로 수렴한다[^5]. 볼록 게임에서는 그 점이 nucleolus 다.
- [von Neumann–Morgenstern 안정 집합](von-neumann-morgenstern-stable-sets.md)과의 대비. 안정 집합은 배분들 사이의 지배로 정의되어 없을 수 있지만, 협상 집합은 한 배분 안의 항의로 정의되어 전가가 있는 한 비어 있지 않다.

[^1]: R. J. Aumann, M. Maschler, "The bargaining set for cooperative games", in *Advances in Game Theory*, Annals of Mathematics Studies 52, Princeton University Press (1964), 443–476.
[^2]: M. Davis, M. Maschler, "The kernel of a cooperative game", Naval Research Logistics Quarterly 12 (1965), 223–259, https://doi.org/10.1002/nav.3800120303
[^3]: D. Schmeidler, "The nucleolus of a characteristic function game", SIAM Journal on Applied Mathematics 17 (1969), 1163–1170, https://doi.org/10.1137/0117107
[^4]: M. Maschler, B. Peleg, L. S. Shapley, "The kernel and bargaining set for convex games", International Journal of Game Theory 1 (1971), 73–93, https://doi.org/10.1007/BF01753435
[^5]: R. E. Stearns, "Convergent transfer schemes for N-person games", Transactions of the American Mathematical Society 134 (1968), 449–459.

# 연관 문서

## 선수지식

- [Nucleolus](nucleolus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics

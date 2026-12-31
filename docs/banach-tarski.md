# Banach–Tarski 분해

# 개요

**Banach–Tarski 분해(Banach–Tarski paradox, Banach–Tarski 역설)** 는 공 하나를 유한 개의 조각으로 나누어 회전과 평행이동만으로 같은 크기의 공 두 개를 만드는 분해다. 종이를 조각내어 다시 놓으면 넓이가 그대로이므로, 조각을 옮기는 것만으로 부피가 두 배가 되는 일은 없어 보인다. 이 분해의 조각 가운데에는 부피를 정할 수 없는 집합이 있어서 부피 보존과 모순되지 않고, 조각은 두 회전이 만드는 낱말들을 첫 글자로 가르는 계산과 [선택공리](axiom-of-choice.md)로 만든다.

# 직관

종이를 조각내어 겹치지 않게 다시 놓으면 넓이가 그대로다. 조각을 움직이는 데 쓴 것이 회전과 평행이동뿐이면 조각마다 넓이가 보존되고, 조각의 넓이를 더한 값도 보존된다. 3 차원의 회전은 이 직관을 깨는 셈을 허락한다.

두 글자 $a,b$ 와 그 역 $a^{-1},b^{-1}$ 로 쓴 유한한 글자열 가운데, 서로 역인 두 글자가 이웃한 곳이 없는 것을 **축약된 낱말(reduced word)** 이라 한다. 예를 들어 $ab^{-1}a$ 는 축약된 낱말이고 $aa^{-1}b$ 는 아니다. 두 낱말의 곱은 두 낱말을 이어 쓴 뒤, 서로 역인 두 글자가 이웃한 곳을 더 없을 때까지 지운 축약된 낱말이다. 예를 들어 $a\cdot a^{-1}b=b$ 다.

축약된 낱말 전체를 첫 글자로 가른다. $S(a)$ 는 $a$ 로 시작하는 낱말 전체이고 $S(a^{-1})$, $S(b)$, $S(b^{-1})$ 도 같게 두며 빈 낱말은 따로 둔다.

$a$ 로 시작하지 않는 낱말 $w$ 에 $a^{-1}$ 를 앞에 붙이면 $a^{-1}w$ 는 $a^{-1}$ 로 시작하므로, $w=a(a^{-1}w)$ 가 $aS(a^{-1})$ 에 들어가고 낱말 전체는 $S(a)$ 와 $aS(a^{-1})$ 의 합집합이다. 같은 계산으로 $S(b)$ 와 $bS(b^{-1})$ 의 합집합도 낱말 전체다. 두 조각 $S(a),S(a^{-1})$ 에서 한쪽에 $a$ 를 곱하면 전체가 나오고, 남은 두 조각 $S(b),S(b^{-1})$ 에서 한쪽에 $b$ 를 곱해도 전체가 나오니, 곱셈만 썼는데 전체가 두 벌 나왔다.

이런 분해를 가진 군이 집합에 작용하고 단위원이 아닌 원소가 어떤 점도 고정하지 않으면, 한 점을 군의 원소들로 옮긴 점 전체인 궤도(orbit)마다 대표원(representative)을 하나씩 골라 군의 분해를 집합의 분해로 옮길 수 있다. 3 차원 회전군 안에 이런 군이 있고, 대표원을 고르는 데 선택공리를 쓴다.

# 정의

## 역설적 분해

군 $G$ 가 집합 $X$ 에 작용한다. $E\subseteq X$ 가 **$G$-역설적($G$-paradoxical)** 이라는 것은 서로소인 부분집합 $A_1,\dots,A_m,C_1,\dots,C_n\subseteq E$ 와 $g_i,h_j\in G$ 가 있어 다음이 성립한다는 뜻이다.

$$E=\bigcup_{i=1}^m g_iA_i=\bigcup_{j=1}^n h_jC_j$$

$E$ 안에서 서로 겹치지 않는 조각들만으로 $E$ 를 두 번 덮는다. 직관 절의 낱말 전체 $E$ 에서 $A_1=S(a)$, $A_2=S(a^{-1})$, $g_1=1$, $g_2=a$ 와 $C_1=S(b)$, $C_2=S(b^{-1})$, $h_1=1$, $h_2=b$ 로 두면 $m=n=2$ 인 분해다. 여기서 $G$ 는 낱말 전체가 곱셈으로 이루는 군, 곧 계수 2 인 자유군 $F_2$ 이고, 낱말을 앞에서 곱해 작용한다.

## 조각내어 같음

$A,B\subseteq X$ 가 **$G$-조각내어 같다($G$-equidecomposable)** 는 것은 유한 분할 $A=\bigsqcup_{i=1}^k A_i$ 와 $B=\bigsqcup_{i=1}^k B_i$ 및 $g_i\in G$ 가 있어 $B_i=g_iA_i$ 인 것이다. 여기서 $\bigsqcup$ 는 서로소인 집합들의 합집합을 뜻한다.

$\mathbb R$ 에 평행이동이 작용할 때 $A=\lbrack 0,2)$ 를 $A_1=\lbrack 0,1)$, $A_2=\lbrack 1,2)$ 로 나누고 $A_2$ 만 $4$ 만큼 옮기면 $B=\lbrack 0,1)\cup\lbrack 5,6)$ 이 된다. 그래서 $A$ 와 $B$ 는 조각내어 같다.

# 성질

## 조각내어 같음의 성질

조각내어 같음은 [동치관계](equivalence-relations.md)다. 추이성은 두 분할을 겹쳐 더 잘게 나눈 조각들로 보인다. $E$ 가 $G$-역설적인 것과, $E$ 안에 서로소인 $A,C$ 가 있어 각각 $E$ 와 조각내어 같은 것은 동치다. 역설적 분해의 정의에서 합집합 $\bigcup g_iA_i$ 는 겹칠 수 있으므로, 역설적 분해에서 뒤쪽 조건으로 가는 방향에는 Banach–Schröder–Bernstein 정리(Banach–Schröder–Bernstein theorem)가 필요하다.

## 자유군의 역설적 분해

계수(rank) 2 인 자유군(free group) $F_2$ 는 직관 절의 축약된 낱말 전체가 곱셈으로 이루는 군이다. $F_2$ 는 왼쪽 곱셈 작용에 대해 $F_2$-역설적이다.

증명은 직관 절의 계산이다. $F\_2=S(a)\cup aS(a^{-1})=S(b)\cup bS(b^{-1})$ 이고 네 조각 $S(a),S(a^{-1}),S(b),S(b^{-1})$ 은 서로소다. 그러나 이 네 조각은 빈 낱말 $e$ 를 덮지 않는다. $F_2$ 전체를 네 조각으로 나누려면 다음과 같이 바꾼다.

$$
A_1=S(a)\cup\lbrace e,a^{-1},a^{-2},\dots\rbrace,\qquad A_2=S(a^{-1})\setminus\lbrace a^{-1},a^{-2},\dots\rbrace
$$

$aA_2$ 는 $a$ 로 시작하지 않는 낱말 가운데 $e,a^{-1},a^{-2},\dots$ 를 뺀 것이므로 $A_1\cup aA_2=F_2$ 가 그대로 성립하고, $A_1,A_2,S(b),S(b^{-1})$ 은 $F_2$ 의 분할이다.

## 회전군의 자유 부분군

3 차원 회전군 $\mathrm{SO}(3)$ 은 계수 2 인 자유 부분군을 갖는다[^1].

$z$ 축과 $x$ 축을 중심으로 각 $\theta$ 만큼 도는 회전 $A,B$ 를 $\cos\theta=1/3$ 으로 잡는다. $\sin\theta=2\sqrt2/3$ 이므로 $A$ 와 $B$ 의 성분에는 $\sqrt2$ 가 들어 있다. 그래서 [행렬](matrices.md) 대신 점 $(1,0,0)$ 을 본다. $A^{\pm1}$ 로 끝나는 길이 $k$ 의 축약된 낱말 $w$ 에 대해, 정수 $p,q,r$ 이 있어 $w(1,0,0)=3^{-k}(p,q\sqrt2,r)$ 이고 $q$ 는 $3$ 으로 나누어떨어지지 않는다. 이것을 낱말 길이에 대한 귀납으로 보인다. 그러면 $q\ne 0$ 이므로 $w(1,0,0)\ne(1,0,0)$ 이고, $w$ 는 항등회전이 아니다.

$B^{\pm1}$ 로 끝나는 축약된 낱말 $w$ 가 항등회전이라고 하자. $w$ 를 $A^j$ ($j$ 는 정수) 다음에 $B^{\pm1}$ 로 시작하는 낱말이 오는 꼴로 쓰고 $n=\vert j\vert+1$ 로 두면, $A^nwA^{-n}$ 은 $A^{-1}$ 로 끝나는 빈 낱말이 아닌 축약된 낱말이다. 항등회전의 켤레는 항등회전이므로 앞 문단과 모순이다.

## Banach–Tarski 정리

$B^3=\lbrace x\in\mathbb R^3:\Vert x\Vert\le 1\rbrace$ 를 닫힌 단위 공이라 하고, 회전과 평행이동을 합성해 얻는 변환 전체의 군을 유클리드 운동군(group of Euclidean motions)이라 한다([등거리변환군](isometry-groups.md)). Banach 와 Tarski 는 1924 년에 $B^3$ 가 유클리드 운동군에 대해 역설적임을 증명했다[^2]. 그보다 앞서 Hausdorff 가 1914 년에 구면에 관한 Hausdorff 역설(Hausdorff paradox)을 발표했다[^3].

증명은 다음 순서로 간다.

1. $\mathrm{SO}(3)$ 의 자유 부분군 $F$ 를 잡는다. $F$ 는 $F$-역설적이다.
2. $F$ 가 구면 $S^2$ 에 작용한다. [Euler 회전 정리](euler-rotation-theorem.md)로 단위원이 아닌 회전은 구면에서 회전축의 두 끝점만 고정하고, $F$ 는 셀 수 있으므로 그 점들을 모은 $D$ 도 셀 수 있다. $x\notin D$ 이고 $h(gx)=gx$ 이면 $g^{-1}hg$ 가 $x$ 를 고정하므로, $S^2\setminus D$ 는 $F$ 의 작용으로 닫혀 있고 고정점이 없다.
3. $S^2\setminus D$ 의 궤도마다 대표원을 하나씩 고른다. 이 선택에 선택공리를 쓴다. 대표원 집합 $M$ 에 대해 $S^2\setminus D=\bigsqcup_{g\in F}gM$ 이다. $F$ 의 조각 $A_i$ 마다 $A_i^\ast=\bigcup_{g\in A_i}gM$ 로 두면, $S^2\setminus D$ 의 조각들이 같은 등식을 만족한다.
4. $D$ 는 셀 수 있으므로 원점을 지나면서 $D$ 의 점을 지나지 않는 직선 $\lambda$ 가 있다. $\lambda$ 를 축으로 각 $\alpha$ 만큼 도는 회전을 $r_\alpha$ 라 하자. 어떤 $n\ge 1$ 과 $P\in D$ 에 대해 $r_{n\alpha}P\in D$ 가 되는 각 $\alpha$ 는 셀 수 있는 개수뿐이다. 그런 각이 아닌 $\theta$ 를 골라 $\rho=r_\theta$ 로 두면 $D,\rho D,\rho^2D,\dots$ 가 서로소다. $\bar D$ 를 이들의 합집합으로 두면 $\rho\bar D=\bar D\setminus D$ 이다. 그래서 $\bar D$ 는 $\rho$ 로 옮기고 $S^2\setminus\bar D$ 는 그대로 두어 $S^2$ 와 $S^2\setminus D$ 가 조각내어 같다. 역설적인 집합과 조각내어 같은 집합도 역설적이므로 $S^2$ 가 역설적이다.
5. 구면의 조각 $P$ 마다 $\lbrace tx:0\lt t\le 1,\thinspace x\in P\rbrace$ 를 잡아 분해를 $B^3\setminus\lbrace 0\rbrace$ 로 옮긴다. 중심점은 원점을 지나면서 공 안에 놓인 원을 잡고, 그 원을 원점이 아닌 중심으로 무한 차수로 도는 회전을 써서 앞과 같은 방법으로 흡수한다.

## 조각의 비가측성

위 분해의 조각 가운데 적어도 하나는 Lebesgue 가측이 아니다.

조각이 전부 가측이라고 하고 Lebesgue [측도](measure.md)를 $\mu$ 로 쓴다. $\mu$ 는 운동으로 바뀌지 않으므로 $\mu(B^3)\le\sum_i\mu(A_i)$ 이고 $\mu(B^3)\le\sum_j\mu(C_j)$ 이다. 조각들은 $B^3$ 안에서 서로소이므로 두 합을 더한 값은 $\mu(B^3)$ 이하다. 그래서 $2\mu(B^3)\le\mu(B^3)$ 인데 $0\lt \mu(B^3)\lt \infty$ 이므로 모순이다.

## 차원의 조건

Tarski 정리(Tarski's theorem)는 다음과 같다. 군 $G$ 가 집합 $X$ 에 작용할 때, $X$ 가 $G$-역설적이 아닌 것과, $X$ 의 모든 부분집합에 $\lbrack 0,1\rbrack$ 의 값을 주고 $\mu(X)=1$ 이며 $G$ 의 작용으로 바뀌지 않는 유한가법 측도 $\mu$ 가 있는 것은 동치다[^4].

$\mathbb R^1$ 과 $\mathbb R^2$ 의 운동군은 [가해군](solvable-groups.md)이고, 가해군은 불변 평균(invariant mean)을 가지므로 [순종군](amenable-groups.md)이다. 순종군에서는 그 작용으로 역설적 분해가 나오지 않는다. 평면에는 모든 부분집합에 값을 주고, 운동으로 바뀌지 않으며, Lebesgue 측도를 확장하는 유한가법 측도가 있다. 이것은 Banach 가 증명했다[^5]. $\mathrm{SO}(3)$ 은 계수 2 인 자유 부분군을 가지므로 순종군이 아니고, 3 차원부터는 이 자유 부분군의 역설적 분해가 공으로 옮겨진다.

# 활용

- 선택공리를 얼마나 써야 하는지 보여 주는 예다. [선택공리의 약한 형태](weak-choice-principles.md)인 종속 선택(dependent choice)을 더한 ZF 에서는 이 분해가 증명되지 않고, [Hahn–Banach 정리](hahn-banach-theorem.md)를 더한 ZF 에서는 증명된다[^6]. 그래서 완전한 선택공리가 없어도 이 분해가 나온다.
- 3 차원 이상에서는 모든 부분집합에 값을 주는 운동불변 유한가법 측도가 Lebesgue 측도를 확장할 수 없다. [Vitali 집합](vitali-set.md)은 가산가법성과 부딪치지만, 이 분해는 유한가법성과도 부딪친다.
- 증명의 3 단계는 [군 작용](group-actions.md)의 궤도마다 대표원을 고르는 구성을 쓴다.

[^1]: S. Wagon, *The Banach–Tarski Paradox*, Encyclopedia of Mathematics and its Applications 24, Cambridge University Press, 1985, ISBN 0-521-30244-7.
[^2]: S. Banach, A. Tarski, Fundamenta Mathematicae 6 (1924), 244–277, DOI 10.4064/fm-6-1-244-277.
[^3]: F. Hausdorff, "Bemerkung über den Inhalt von Punktmengen", Mathematische Annalen 75 (1914), 428–433.
[^4]: A. Tarski, "Algebraische Fassung des Maßproblems", Fundamenta Mathematicae 31 (1938), 207–223.
[^5]: S. Banach, "Sur le problème de la mesure", Fundamenta Mathematicae 4 (1923), 7–33, DOI 10.4064/fm-4-1-7-33.
[^6]: J. Pawlikowski, "The Hahn–Banach theorem implies the Banach–Tarski paradox", Fundamenta Mathematicae 138 (1991), 21–22, DOI 10.4064/fm-138-1-21-22.

# 연관 문서

## 선수지식

- [선택공리](axiom-of-choice.md)
- [군 작용](group-actions.md)
- [측도](measure.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #measure_theory #group_theory #foundations

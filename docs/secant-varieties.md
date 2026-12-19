# 할선 다양체

# 개요

**할선 다양체(secant variety)** 는 사영다양체 위의 점 $r$ 개가 펼치는 사영 부분공간들을 모두 합친 것의 닫힘이다. $\mathbb P^5$ 안의 곡면 위 두 점을 잇는 직선을 모두 모으면, 곡면 위의 점 쌍이 $4$ 차원이고 직선 위의 위치가 $1$ 차원이라 $\mathbb P^5$ 를 채울 것으로 기대한다. Veronese 곡면에서는 이 합집합이 삼차 초곡면에 그치고, 할선 다양체는 이런 차원의 어긋남을 접공간의 계산으로 판정한다.

# 직관

[Veronese 매장](veronese-embedding.md) 문서에서 Veronese 곡면은 $3\times 3$ 대칭 행렬 가운데 계수가 $1$ 인 것들이다. 두 점을 잇는 직선 위의 점은 계수 $1$ 행렬 두 개의 일차결합이므로 계수가 $2$ 이하다. 그래서 할선들의 합집합은 행렬식이 $0$ 인 삼차 초곡면 안에 있고, $\mathbb P^5$ 를 채우지 못한다.

차원을 세는 다른 방법이 접공간이다. 두 점 $p,q$ 를 잇는 직선 위의 일반적인 점에서 할선 다양체의 접공간은 $p$ 와 $q$ 에서 곡면의 접평면이 펼치는 공간이다. Veronese 곡면에서는 두 접평면이 한 점에서 만나므로, 둘이 펼치는 공간은 $5$ 차원이 아니라 $4$ 차원이다.

# 정의

$X\subset\mathbb P^N$ 을 사영다양체라 하자. 점 $p_1,\dots,p_r\in X$ 가 펼치는 사영 부분공간을 $\langle p_1,\dots,p_r\rangle$ 이라 쓰면 다음 닫힘을 $X$ 의 $r$ 번째 **할선 다양체** 라 한다.

$$
\sigma_r(X)=\overline{\bigcup\langle p_1,\dots,p_r\rangle}
$$

합집합은 $X$ 의 점 $p_1,\dots,p_r$ 전체에 걸친다. $\dim X=m$ 이면 매개변수를 세어 $\dim\sigma_r(X)\le\min(rm+r-1,\thinspace N)$ 이다. 이 값을 **기대 차원(expected dimension)** 이라 하고, 실제 차원이 이보다 작으면 $X$ 가 **$r$ 결손(r-defective)** 이라 한다. Veronese 곡면은 $r=2$ 에서 기대 차원 $5$, 실제 차원 $4$ 로 $2$ 결손이다.

# 성질

## Terracini 보조정리

$p_1,\dots,p_r\in X$ 가 일반적인 점이고 $z\in\langle p_1,\dots,p_r\rangle$ 가 일반적인 점이면, $z$ 에서 $\sigma_r(X)$ 의 접공간은 $X$ 의 접공간 $T_{p_1}X,\dots,T_{p_r}X$ 가 펼치는 공간이다[^1].

이를 **Terracini 보조정리(Terracini's lemma)** 라 한다. 할선 다양체의 차원이 접공간들의 합의 차원과 같으므로, 결손 여부를 선형대수로 판정한다.

## Waring 계수와 맺는 관계

$X$ 가 $s$ 차 Veronese 다양체이면 $\sigma_r(X)$ 의 일반적인 점은 일차식 $r$ 개의 $s$ 제곱의 합이다. 그래서 일반 형식의 [Waring 계수](waring-rank.md)는 $\sigma_r(X)=\mathbb P^N$ 이 되는 가장 작은 $r$ 이다. Terracini 보조정리로 접공간을 적으면 이 판정은 $r$ 개의 점에서 이중점을 갖는 $s$ 차 초곡면이 존재하는지의 문제가 되고, [Alexander–Hirschowitz 정리](alexander-hirschowitz-theorem.md)가 그 답이다.

## Severi 정리

$\mathbb P^5$ 안의 매끄러운 곡면으로 초평면에 들지 않고 $\sigma_2$ 가 $\mathbb P^5$ 를 채우지 않는 것은 Veronese 곡면뿐이다. 이를 Severi 정리(Severi's theorem)라 한다[^2]. $\sigma_2(X)\ne\mathbb P^5$ 이면 일반적인 점에서 $\mathbb P^4$ 로 사영해도 할선이 사영 중심을 지나지 않아 곡면이 매끄럽게 묻힌다.

# 활용

- 텐서의 계수. 계수 $r$ 이하인 텐서의 닫힘이 [Segre 매장](segre-embedding.md)의 상의 할선 다양체이고, 그 방정식이 계수 판정에 쓰인다.
- 행렬식 다양체. Segre 다양체 $\mathbb P^{a}\times\mathbb P^{b}$ 의 $r$ 번째 할선 다양체는 계수 $r$ 이하인 행렬이 이루는 다양체이고, 그 아이디얼이 $(r+1)\times(r+1)$ 소행렬식이다.
- 곡선의 사영. 곡선은 $\sigma_2$ 의 차원이 $3$ 이하라 $\mathbb P^3$ 으로 사영해도 매끄럽게 묻힌다.

[^1]: J. Harris, *Algebraic Geometry: A First Course*, Graduate Texts in Mathematics 133, Springer, 1992, 15 강과 16 강.

[^2]: F. L. Zak, *Tangents and Secants of Algebraic Varieties*, Translations of Mathematical Monographs 127, American Mathematical Society, 1993.

# 연관 문서

## 선수지식

- [Veronese 매장](veronese-embedding.md)

## 더 알아보기

- [Alexander–Hirschowitz 정리](alexander-hirschowitz-theorem.md)

#algebra #combinatorics

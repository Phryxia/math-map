# Goldstine 정리

# 개요

**Goldstine 정리(Goldstine's theorem)** 는 [Banach 공간](banach-spaces.md) $X$ 의 단위구를 이중쌍대 공간 $X^{\ast\ast}$ 에 넣으면, 그 상이 $X^{\ast\ast}$ 의 단위구에서 약 $\ast$ 위상으로 조밀하다는 정리다. $0$ 으로 가는 수열의 공간에서 $(1,1,1,\dots)$ 은 원소가 아니지만, 앞의 $N$ 개만 $1$ 인 수열들이 그것에 약 $\ast$ 의 뜻으로 다가간다.

이중쌍대 공간의 원소는 원래 공간의 원소가 아닐 수 있다. Goldstine 정리는 그런 원소도 원래 공간의 원소로 약 $\ast$ 근사된다는 것을 보이고, [반사 공간](reflexive-spaces.md)의 판정에 쓰인다.

# 직관

$c_0$ 는 $0$ 으로 수렴하는 실수열의 공간이고, 쌍대는 절댓값의 합이 유한한 수열의 공간 $\ell^1$, 이중쌍대는 유계 수열의 공간 $\ell^\infty$ 다. $u=(1,1,1,\dots)$ 은 $\ell^\infty$ 의 단위구에 있지만 $c_0$ 에는 없다.

$x^{(N)}$ 을 앞의 $N$ 개만 $1$ 이고 나머지가 $0$ 인 수열이라 하면 $x^{(N)}\in c_0$ 이고 노름이 $1$ 이다. $\ell^1$ 의 원소 $a$ 로 $x^{(N)}$ 을 재면 $a_1+\cdots+a_N$ 이고, 이 값은 $a$ 의 성분을 모두 더한 값, 곧 $a$ 로 $u$ 를 잰 값으로 간다. 그래서 $\ell^1$ 의 원소로 재는 모든 값에서 $x^{(N)}$ 이 $u$ 에 다가간다. 노름으로는 $\Vert u-x^{(N)}\Vert_\infty=1$ 이어서 다가가지 않는다.

# 정의

$J:X\to X^{\ast\ast}$ 는 $J(x)(f)=f(x)$ 로 정의되는 표준 매장이고 등거리다. $X^{\ast\ast}$ 의 **약 $\ast$ 위상(weak-star topology)** 은 모든 $f\in X^\ast$ 에서 $\varphi\mapsto\varphi(f)$ 가 연속이 되는 가장 거친 위상이다. $B_X$, $B_{X^{\ast\ast}}$ 는 닫힌 단위구다.

# 성질

## Goldstine 정리

Goldstine 의 정리에 따르면 $J(B_X)$ 는 $B_{X^{\ast\ast}}$ 에서 약 $\ast$ 위상으로 조밀하다[^1].

증명은 $J(B_X)$ 의 약 $\ast$ 닫힘 $K$ 가 볼록이고 약 $\ast$ 닫혀 있다는 데서 시작한다. $\varphi\in B_{X^{\ast\ast}}$ 가 $K$ 밖에 있다고 하자. 약 $\ast$ 위상에서 연속인 선형범함수는 $X^\ast$ 의 원소로 주어지므로, [Hahn–Banach 정리](hahn-banach-theorem.md)의 분리 정리로 $f\in X^\ast$ 와 실수 $c$ 가 있어 모든 $x\in B_X$ 에서 $f(x)\le c\lt\varphi(f)$ 이다. 왼쪽의 상한은 $\Vert f\Vert$ 이므로 다음 부등식이 되어 모순이다.

$$
\Vert f\Vert\lt\varphi(f)\le\Vert\varphi\Vert\Vert f\Vert\le\Vert f\Vert
$$

## 반사성의 판정

$B_X$ 가 [약한 위상](weak-topology.md)에서 콤팩트이면 $J(B_X)$ 는 약 $\ast$ 콤팩트이므로 약 $\ast$ 닫혀 있다. Goldstine 정리로 $J(B_X)=B_{X^{\ast\ast}}$ 이고 $J$ 는 전사다. 반사 공간 문서의 Kakutani 정리의 한 방향이 이렇게 나온다.

## 국소 반사성

Goldstine 정리의 근사를 유한차원에서 노름으로 정밀하게 한 것이 국소 반사성 원리(principle of local reflexivity)다. $X^{\ast\ast}$ 의 유한차원 부분공간 $E$ 와 $X^\ast$ 의 유한차원 부분공간 $F$, $\varepsilon\gt 0$ 이 주어지면, $E$ 에서 $X$ 로 가는 단사 선형사상 $T$ 가 있어 $\Vert T\Vert\Vert T^{-1}\Vert\le 1+\varepsilon$ 이고 $E\cap J(X)$ 에서 $J^{-1}$ 과 같으며 $F$ 의 원소에서 값을 보존한다[^2].

# 활용

- 균일 볼록 공간의 반사성. [균일 볼록 공간](uniformly-convex-spaces.md)의 Milman–Pettis 정리는 노름이 $1$ 인 $\varphi\in X^{\ast\ast}$ 를 $J(B_X)$ 의 그물로 약 $\ast$ 근사한 뒤, 균일 볼록성으로 그 그물이 노름으로도 수렴함을 보인다.
- 이중쌍대로 확장. $X$ 위의 유계 선형사상이나 쌍선형 사상을 $X^{\ast\ast}$ 로 확장할 때, 약 $\ast$ 조밀성으로 확장이 원래 값들의 극한으로 정해진다. [Banach 대수](banach-algebras.md)의 이중쌍대에 곱을 주는 Arens 곱이 이렇게 정의된다.

[^1]: H. H. Goldstine, "Weakly complete Banach spaces", Duke Mathematical Journal 4 (1938), 125–131.

[^2]: J. Lindenstrauss, H. P. Rosenthal, "The Lp spaces", Israel Journal of Mathematics 7 (1969), 325–349.

# 연관 문서

## 선수지식

- [반사 공간](reflexive-spaces.md)
- [Hahn–Banach 정리](hahn-banach-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #topology #analysis

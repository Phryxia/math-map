# 장애 이론

# 개요

**장애 이론(obstruction theory)** 은 작은 부분에서 정의된 연속사상을 전체 공간으로 늘릴 수 있는지를 차원을 하나씩 올리며 판정하는 방법이다. 구면 $S^2$ 위에 어디서도 $0$ 이 아닌 접벡터장을 만들려 하면 북극 하나를 뺀 나머지에서는 쉽게 만들어지지만, 북극 근처의 작은 원판으로 늘리는 마지막 단계에서 막힌다. 장애 이론은 각 단계에서 막히는 정도를 [코호몰로지](cohomology.md)류 하나로 적고, 그 류가 $0$ 이면 늘릴 수 있고 $0$ 이 아니면 그 차원에서 막힌다고 판정한다.

# 직관

구면 $S^2$ 위에 어디서도 $0$ 이 아닌 접벡터장을 만들려고 한다. 북극 하나를 뺀 나머지는 평면과 위상동형이므로 그 위에서는 평면의 상수 [벡터장](vector-fields.md)을 옮겨 오면 되고, 남은 일은 북극을 포함하는 작은 원판으로 이 벡터장을 늘리는 것이다. 북극 둘레의 작은 원 위에서 벡터는 각 점의 접평면에 놓인 $0$ 아닌 벡터이고, 접평면을 하나로 동일시하면 원에서 $\mathbb R^2\setminus\lbrace 0\rbrace$ 로 가는 사상이 된다. 원을 한 바퀴 돌 때 이 벡터가 감는 횟수가 정수 하나로 정해진다.

이 정수가 $0$ 이면 사상이 한 점으로 줄어드는 호모토피를 갖고, 그 호모토피를 반지름 방향으로 펴면 원판 위의 벡터장이 된다. 감는 수가 $0$ 이 아니면 그런 호모토피가 없어 늘릴 수 없다. 앞의 벡터장에서 감는 수를 세면 $2$ 이므로 $S^2$ 위에는 영점 없는 접벡터장이 없다.

세포를 하나 더 붙일 때마다 그 세포의 경계에서 이미 정해진 사상이 목표 공간의 [호모토피군](homotopy-groups.md)에서 원소 하나를 주고, 그 원소가 $0$ 일 때만 세포 위로 늘어난다. 세포마다 나오는 이 원소들을 모으면 코사슬이 되고, 그 코호몰로지류가 늘리기의 장애다.

# 정의

## 장애 코사슬

$X$ 는 [CW 복합체](cw-complexes.md)(CW complex, closure-finite weak topology)이고 $X^{(n)}$ 은 차원 $n$ 이하인 세포 전체다. $Y$ 는 경로연결이고 $\pi_1(Y)$ 가 모든 $\pi_n(Y)$ 에 자명하게 작용한다고 가정한다.

$f\colon X^{(n)}\to Y$ 가 주어져 있다. 각 $(n+1)$ 세포 $e$ 의 붙임사상 $\varphi_e\colon S^n\to X^{(n)}$ 에 대해 합성 $f\circ\varphi_e$ 가 $\pi_n(Y)$ 의 원소를 정한다. 이 대응을 **장애 코사슬(obstruction cochain)** 이라 하고, 다음 두 식으로 적는다. 위는 $c(f)$ 가 사는 곳이고 아래는 세포 $e$ 에서 값이다.

$$
\begin{gathered}
c(f)\in C^{n+1}(X;\pi_n(Y))\cr
c(f)(e)=\lbrack f\circ\varphi_e\rbrack
\end{gathered}
$$

$X=D^2$ 를 0 세포 하나, 1 세포 하나, 2 세포 하나로 쌓고 $X^{(1)}=S^1$ 에서 $Y=S^1$ 로 가는 항등사상 $f$ 를 잡으면, 2 세포의 붙임사상은 $S^1$ 을 한 번 도는 사상이라 $c(f)(e^2)=1\in\pi_1(S^1)=\mathbb Z$ 다. $\pi_1(Y)$ 의 작용이 자명하지 않으면 계수가 국소계(local system)가 되고 코호몰로지도 국소계수 코호몰로지로 바꾼다.

## 장애류

성질 절에서 보듯 $c(f)$ 는 코사이클이다. 그 코호몰로지류인 다음 류를 **장애류(obstruction class)** 라 한다.

$$
\mathfrak o(f)=\lbrack c(f)\rbrack\in H^{n+1}(X;\pi_n(Y))
$$

$X=D^2$ 의 예에서는 $C^1\to C^2$ 의 코경계가 1 세포를 2 세포의 경계에 한 번 놓으므로 $c(f)$ 는 코경계이고 $\mathfrak o(f)=0$ 이다. $f$ 를 1 세포 위에서 상수사상으로 바꾸면 $D^2$ 위로 늘어난다. 1 세포 위의 $f$ 를 그대로 두면 $c(f)\ne 0$ 이므로 늘어나지 않는다.

# 성질

## 확장 정리

$c(f)$ 는 코사이클이다. $f\colon X^{(n)}\to Y$ 를 바꾸지 않고 $X^{(n+1)}$ 로 늘릴 수 있을 필요충분조건은 $c(f)=0$ 이라는 것이다. $X^{(n-1)}$ 위에서만 그대로 두고 $n$ 세포 위에서 바꾸는 것을 허용하면, 늘릴 수 있을 필요충분조건은 $\mathfrak o(f)=0$ 이라는 것이다[^1].

앞 문장은 정의에서 나온다. $c(f)(e)=0$ 이면 $f\circ\varphi_e$ 가 상수사상과 호모토픽하고, 그 호모토피를 세포 $e$ 위에 펴면 확장이 나온다.

뒤 문장은 $f$ 를 $n$ 세포 위에서 바꿀 때 코사슬이 어떻게 바뀌는지로 나온다. 코사슬 $d\in C^n(X;\pi_n(Y))$ 하나마다 $X^{(n-1)}$ 에서 $f$ 와 일치하는 새 사상 $f_d$ 가 있고 $c(f_d)=c(f)+\delta d$ 를 만족한다. 그러므로 어떤 $f_d$ 에 대해 $c(f_d)=0$ 일 필요충분조건은 $c(f)$ 가 코경계라는 것이다.

## 단면의 장애

올이 $F$ 인 올다발 $p\colon E\to B$ 의 단면은 항등사상의 올림이므로 같은 판정을 받는다. $B$ 의 $n$ 골격 위에 단면이 있을 때 $(n+1)$ 골격으로 늘리는 장애는 다음 군에 있다.

$$
H^{n+1}(B;\pi_n(F))
$$

$F$ 가 $(n-1)$ 연결이면 $n$ 골격까지는 장애가 없으므로 $n$ 골격 위의 단면이 항상 있고, 첫 장애류가 단면의 선택과 무관하게 정해진다. 그때 이 류는 올다발만으로 정해지는 불변량이고 특성류가 된다.

## 호모토피의 장애

두 사상 $f,g\colon X\to Y$ 사이의 호모토피가 $X^{(n-1)}$ 위에 주어져 있을 때 그것을 $X^{(n)}$ 위로 늘리는 장애는 다음 군에 있다.

$$
H^{n+1}(X\times I,X\times\partial I;\pi_n(Y))\cong H^{n}(X;\pi_n(Y))
$$

확장 정리를 쌍 $(X\times I,X\times\partial I)$ 에 적용한 것이다.

$Y=K(G,n)$ 이면 $\pi_i(Y)$ 가 $i=n$ 에서만 $0$ 이 아니므로 확장의 장애는 $H^{n+1}(X;G)$ 에서만, 호모토피의 장애는 $H^n(X;G)$ 에서만 나온다. 이 계산에서 [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md)의 표현가능성 $\lbrack X,K(G,n)\rbrack\cong H^n(X;G)$ 가 나온다.

# 활용

- 벡터장과 Euler 류(Euler class). 차수 $n$ 인 실[벡터다발](vector-bundles.md)에서 영점 없는 단면을 찾는 문제는 올이 $\mathbb R^n\setminus\lbrace 0\rbrace\simeq S^{n-1}$ 인 다발의 단면 문제다. 첫 장애가 $H^n(B;\mathbb Z)$ 의 Euler 류이고, [접다발](tangent-bundle.md)에 적용하면 이 류의 값이 [Euler 지표](euler-characteristic.md)이고, $\chi(S^2)=2\ne 0$ 이므로 $S^2$ 에는 영점 없는 접벡터장이 없다.
- [Stiefel–Whitney 류](stiefel-whitney-classes.md). 차수 $n$ 다발에서 서로 일차독립인 단면 $k$ 개를 찾는 문제의 첫 장애가 $w_{n-k+1}$ 이다. [특성류](characteristic-classes.md)는 이런 단면 문제의 장애류로 해석된다.
- [Postnikov 탑](postnikov-tower.md). 탑의 한 단계 $X_n\to X_{n-1}$ 은 올이 $K(\pi_n(X),n)$ 인 올다발이고, 그 올다발을 정하는 $k$-불변량이 $H^{n+1}(X_{n-1};\pi_n(X))$ 의 원소다. 사상을 한 단계씩 올릴 때 나오는 장애는 그 류를 사상으로 당긴 것이다.
- 사상의 올림. 올다발 $p\colon E\to B$ 와 사상 $g\colon X\to B$ 에 대해 $g$ 를 $E$ 로 올리는 문제는 $g$ 로 끌어온 다발의 단면 문제와 같다. [덮개공간](covering-spaces.md)의 올림 판정은 $F$ 가 이산일 때의 경우다.

[^1]: Hatcher, *Algebraic Topology*, 4.3 절.

# 연관 문서

## 선수지식

- [CW 복합체](cw-complexes.md)
- [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md)

## 더 알아보기

- [Postnikov 탑](postnikov-tower.md)

#algebraic_topology #topology

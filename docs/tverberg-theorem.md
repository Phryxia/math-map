# Tverberg 정리

# 개요

**Tverberg 정리(Tverberg's theorem)** 는 점이 충분히 많으면 그 점들을 여러 무리로 나누어 무리들의 볼록 껍질이 한 점에서 모두 겹치게 할 수 있다는 정리다. 평면의 점 $7$ 개는 세 무리로 나누어, 무리마다 만드는 다각형이나 선분이나 점이 모두 같은 점을 포함하게 할 수 있다. 점이 $6$ 개면 그렇게 나눌 수 없는 배치가 있다. 이 정리는 $d$ 차원에서 $r$ 무리로 나누는 데 필요한 점의 수가 $(r-1)(d+1)+1$ 임을 보인다.

# 직관

수직선 위의 점 $1,2,3,4,5$ 를 세 무리로 나누어, 무리마다 점들을 잇는 가장 짧은 구간을 그렸을 때 세 구간이 한 점에서 겹치게 하려 한다. 가운데 점 $3$ 을 혼자 한 무리로 두고 나머지를 $\lbrace 1,5\rbrace$, $\lbrace 2,4\rbrace$ 로 짝지으면 구간 $\lbrack 1,5\rbrack$ 와 $\lbrack 2,4\rbrack$ 가 모두 점 $3$ 을 포함한다. 점 $1,\dots,2r-1$ 을 $r$ 무리로 나누는 것도 같다. 가운데 점 $r$ 을 혼자 두고 $\lbrace 1,2r-1\rbrace,\lbrace 2,2r-2\rbrace,\dots,\lbrace r-1,r+1\rbrace$ 로 짝지으면 모든 구간이 점 $r$ 을 포함한다.

점이 $2r-2$ 개이면 이렇게 나눌 수 없다. 공통점을 $c$ 라 하면, $c$ 를 점으로 갖지 않는 무리는 $c$ 왼쪽의 점과 오른쪽의 점을 하나씩은 가져야 한다. 점 하나짜리 무리는 $\lbrace c\rbrace$ 뿐이므로 많아야 하나이고, 나머지 $r-1$ 개 무리가 점을 둘 이상 쓴다. 그러면 점이 $1+2(r-1)=2r-1$ 개 이상 있어야 한다.

평면에서 두 무리로 나누면 점 네 개로 된다. 정사각형의 네 꼭짓점은 두 대각선으로 나누면 두 선분이 중심에서 만난다. 삼각형의 세 꼭짓점과 그 안의 점 하나는, 안의 점을 혼자 두면 삼각형이 그 점을 포함한다. 한 직선 위에 있지 않은 점 세 개는 어떻게 둘로 나누어도 점 하나와 그 맞은편 선분이 만나지 않는다.

$d$ 차원 공간에서 $r$ 무리로 나누는 데 필요한 점의 수는 $(r-1)(d+1)+1$ 이다. $d=1$ 이면 $2r-1$ 이고 $d=2$, $r=2$ 이면 $4$ 여서 위의 계산과 맞는다.

# 정의

## Tverberg 분할

$\mathbb R^d$ 의 점 $x_1,\dots,x_N$ 의 첨자를 서로 겹치지 않는 공집합 아닌 부분 $P_1,\dots,P_r$ 로 나눈 것이 다음을 만족하면 **Tverberg 분할(Tverberg partition)** 이라 한다.

$$
\bigcap_{j=1}^r\mathrm{conv}\lbrace x_i : i\in P_j\rbrace\ne\varnothing
$$

여기서 $\mathrm{conv}$ 는 볼록 껍질(convex hull)이다. 교집합의 점을 **Tverberg 점(Tverberg point)** 이라 한다.

직관 절의 점 $1,\dots,5$ 에서 $\lbrace 3\rbrace,\lbrace 1,5\rbrace,\lbrace 2,4\rbrace$ 는 $r=3$ 인 Tverberg 분할이고 Tverberg 점은 $3$ 하나다. 정사각형의 두 대각선은 $r=2$ 인 Tverberg 분할이고 Tverberg 점은 중심이다.

# 성질

## Tverberg 정리

$N=(r-1)(d+1)+1$ 이면 $\mathbb R^d$ 의 점 $x_1,\dots,x_N$ 은 Tverberg 분할 $P_1,\dots,P_r$ 을 갖는다. Tverberg 가 1966 년에 증명했다.[^1]

$r=2$ 인 경우, 곧 점 $d+2$ 개를 둘로 나누는 진술은 Radon 정리(Radon's theorem)이고, Radon 정리는 [Helly 정리](helly-theorem.md)의 증명에 쓰인다.

## 다색 Carathéodory 정리

[다색 Carathéodory 정리](colorful-caratheodory.md)는 $\mathbb R^D$ 의 유한집합 $C_1,\dots,C_{D+1}$ 이 모두 원점을 볼록 껍질에 포함하면, $c_i\in C_i$ 를 하나씩 골라 원점이 $\mathrm{conv}\lbrace c_1,\dots,c_{D+1}\rbrace$ 에 들게 할 수 있다는 정리다. Bárány 가 1982 년에 증명했다.[^2] $C_1=\cdots=C_{D+1}$ 인 경우가 Carathéodory 정리(Carathéodory's theorem)다. 아래 증명이 이 정리를 쓴다.

## Sarkaria 의 증명

Sarkaria 의 증명은 다음과 같다.[^3] $\mathbb R^{r-1}$ 의 벡터 $v_1,\dots,v_r$ 을 합이 $0$ 이고 그 가운데 어느 $r-1$ 개도 일차독립이 되게 잡는다. 정삼각형이나 정단체의 꼭짓점을 무게중심에서 본 벡터가 그런 예다. 이때 $w_j\in\mathbb R^{d+1}$ 에 대해 다음 동치가 성립한다.

$$
\sum_{j=1}^r w_j\otimes v_j=0 \iff w_1=w_2=\cdots=w_r
$$

$y_i=(x_i,1)\in\mathbb R^{d+1}$ 로 두고 $D=(d+1)(r-1)$ 차원 공간 $\mathbb R^{d+1}\otimes\mathbb R^{r-1}$ 에서 $C_i=\lbrace y_i\otimes v_j : j=1,\dots,r\rbrace$ 를 생각한다. $C_i$ 의 평균이 $0$ 이므로 원점은 각 $\mathrm{conv}(C_i)$ 에 들고, 집합의 개수 $N$ 은 $D+1$ 이다.

다색 Carathéodory 정리로 첨자 $j(i)$ 와 합이 $1$ 인 $\lambda_i\ge 0$ 을 골라 다음이 성립하게 한다.

$$
\sum_{i=1}^N\lambda_iy_i\otimes v_{j(i)}=0
$$

$P_j=\lbrace i : j(i)=j\rbrace$ 로 묶고 $w_j$ 를 $i\in P_j$ 에 걸친 $\lambda_iy_i$ 의 합으로 두면, 위의 동치에서 $w_j$ 가 $j$ 에 무관하다. 마지막 좌표를 보면 $P_j$ 에 걸친 $\lambda_i$ 의 합이 모든 $j$ 에서 $1/r$ 로 같으므로 각 $P_j$ 는 공집합이 아니다. 앞의 $d$ 개 좌표에 $r$ 을 곱한 점, 곧 $P_j$ 의 점들을 무게 $r\lambda_i$ 로 평균한 점이 모든 $\mathrm{conv}\lbrace x_i : i\in P_j\rbrace$ 에 공통인 점이다.

## 개수의 최선성

$\mathbb R^d$ 의 점 $(r-1)(d+1)$ 개를 일반 위치(general position)에 두면 Tverberg 분할이 존재하지 않는다. 부분 $P_j$ 의 볼록 껍질은 차원이 $\vert P_j\vert-1$ 인 아핀 부분공간에 들고, 그 여차원은 $d-\vert P_j\vert+1$ 이다. 일반 위치에서 이런 부분공간 $r$ 개가 한 점에서 만나려면 여차원을 모두 더한 값이 $d$ 이하여야 한다. 이는 $\vert P_j\vert$ 를 모두 더한 점의 수가 $(r-1)(d+1)+1$ 이상이라는 조건과 동치다.

## 중심점

$r=\lceil n/(d+1)\rceil$ 로 두면 점 $n$ 개의 Tverberg 점은 Tukey 깊이(Tukey depth)가 $r$ 이상이다. 그 점을 포함하는 닫힌 반공간이 어느 부분의 점도 포함하지 않으면 그 부분의 볼록 껍질이 열린 여집합에 들어 모순이므로, 반공간은 부분마다 점을 하나 이상 포함한다. 이것으로 [중심점 정리](centerpoint-theorem.md)가 다시 증명된다.

## 위상적 Tverberg 정리

$N=(r-1)(d+1)$ 차원 단체 $\Delta^N$ 에서 $\mathbb R^d$ 로 가는 연속사상 $f$ 에 대해, 서로 겹치지 않는 면 $\sigma_1,\dots,\sigma_r$ 가 존재해 $f(\sigma_1)\cap\cdots\cap f(\sigma_r)\ne\varnothing$ 이라는 진술을 **위상적 Tverberg 정리(topological Tverberg theorem)** 라 한다. $f$ 가 꼭짓점의 아핀 확장이면 Tverberg 정리다.

- $r$ 이 소수이면 Bárány, Shlosman, Szűcs 가 증명했다.[^4] 증명은 $\mathbb Z/r$ 이 자유롭게 작용하는 공간에 대한 [Borsuk–Ulam 정리](borsuk-ulam.md) 꼴의 정리를 쓴다.
- $r$ 이 소수의 거듭제곱이면 Özaydin 이 같은 방법을 $(\mathbb Z/p)^k$ 의 작용으로 바꾸어 증명했다.[^6]
- $r$ 이 소수의 거듭제곱이 아니면 $d\ge 3r+1$ 에서 진술이 거짓이다. Mabillard 와 Wagner 의 사상 구성을 Frick 이 적용해 반례를 만들었다.[^5]

# 활용

- 중심점 정리의 두 번째 증명이 Tverberg 점에서 나온다.
- Helly 정리의 증명에 $r=2$ 인 경우, 곧 Radon 정리를 쓴다.
- 위상적 Tverberg 정리는 Borsuk–Ulam 정리의 등변 위상수학(equivariant topology) 방법이 조합기하에 쓰이는 예다.

[^1]: H. Tverberg, *A generalization of Radon's theorem*, J. London Math. Soc. 41 (1966), 123–128.
[^2]: I. Bárány, *A generalization of Carathéodory's theorem*, Discrete Math. 40 (1982), 141–152.
[^3]: K. S. Sarkaria, *Tverberg's theorem via number fields*, Israel J. Math. 79 (1992), 317–320.
[^4]: I. Bárány, S. B. Shlosman, A. Szűcs, *On a topological generalization of a theorem of Tverberg*, J. London Math. Soc. (2) 23 (1981), 158–164.
[^5]: P. V. M. Blagojević, F. Frick, G. M. Ziegler, *Barycenters of polytope skeleta and counterexamples to the topological Tverberg conjecture, via constraints*, J. Eur. Math. Soc. 21 (2019). Frick 의 반례와 그 구성이 정리되어 있다.
[^6]: M. Özaydin, *Equivariant maps for the symmetric group*, preprint, University of Wisconsin–Madison, 1987.

# 연관 문서

## 선수지식

- [Helly 정리](helly-theorem.md)
- [다색 Carathéodory 정리](colorful-caratheodory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics #algebraic_topology

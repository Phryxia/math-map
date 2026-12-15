# 껍질 벗기기 가능성

# 개요

**껍질 벗기기 가능성(shellability)** 은 단체 복합체의 가장 큰 면들을 하나씩 더해 나갈 때, 새 면이 이미 더한 부분과 언제나 한 차원 낮은 면들을 따라 만나도록 하는 순서가 있다는 성질이다. 정팔면체의 겉면은 삼각형 여덟 장으로 되어 있고, 한 장씩 더하면서 꼭짓점과 모서리가 몇 개 늘어나는지 세면 전체 면의 수가 나온다. 이 셈은 새 삼각형이 앞의 것과 모서리를 따라 만날 때만 단순해진다.

이 성질이 있으면 면의 수는 "공유한 모서리가 $i$ 개인 삼각형이 몇 장인가" 라는 수열 하나로 정해지고, 그 수열이 [Stanley–Reisner 환](stanley-reisner-rings.md)의 h 벡터와 같다.

# 직관

정팔면체의 꼭짓점을 $\pm e_1,\pm e_2,\pm e_3$ 이라 하고, $e_i$ 를 $i$, $-e_i$ 를 $i'$ 로 적는다. 겉면의 삼각형은 세 쌍에서 하나씩 고른 $\lbrace 1,2,3\rbrace$, $\lbrace 1',2,3\rbrace$, $\dots$, $\lbrace 1',2',3'\rbrace$ 여덟 장이다. 이 여덟 장을 프라임 표시가 적은 것부터 차례로 더한다.

첫 장 $\lbrace 1,2,3\rbrace$ 은 꼭짓점 $3$ 개, 모서리 $3$ 개, 삼각형 $1$ 장을 더한다. 프라임이 하나인 $\lbrace 1',2,3\rbrace$ 은 모서리 $23$ 하나를 따라 앞의 것과 만나고 꼭짓점 $1'$ 과 모서리 둘을 더한다. 프라임이 둘인 $\lbrace 1',2',3\rbrace$ 은 앞서 더한 $\lbrace 1',2,3\rbrace$ 과 $\lbrace 1,2',3\rbrace$ 의 모서리 $1'3$, $2'3$ 을 따라 만나고 모서리 $1'2'$ 하나만 더한다. 마지막 $\lbrace 1',2',3'\rbrace$ 은 세 모서리가 모두 이미 있어 삼각형만 더한다.

더하는 꼭짓점, 모서리, 삼각형의 수는 앞의 것과 공유하는 모서리의 수 $r$ 로만 정해진다. $r=0,1,2,3$ 이면 차례로 $(3,3,1)$, $(1,2,1)$, $(0,1,1)$, $(0,0,1)$ 이다. 그래서 공유하는 모서리 수가 $0,1,2,3$ 인 삼각형의 수 $(1,3,3,1)$ 만 알면 다음 계산으로 꼭짓점 $6$, 모서리 $12$, 삼각형 $8$ 이 나온다.

$$
1\cdot(3,3,1)+3\cdot(1,2,1)+3\cdot(0,1,1)+1\cdot(0,0,1)=(6,12,8)
$$

둘째 장으로 $\lbrace 1',2',3\rbrace$ 을 더하면 첫 장과 꼭짓점 $3$ 하나만 공유해 꼭짓점 $2$ 개, 모서리 $3$ 개, 삼각형 $1$ 장을 더한다. 이 증가분은 위의 네 가지 가운데 어느 것도 아니다. 모든 단계에서 새 장이 모서리를 따라서만 앞의 것과 만나는 순서를 shelling 이라 한다.

# 정의

## 순수 복합체

단체 복합체, 면, $f_i$, $D$ 의 정의와 기호는 Stanley–Reisner 환 문서의 것을 쓴다. 곧 $f_i$ 는 크기 $i$ 인 면의 수이고 $D$ 는 가장 큰 면의 크기다. 다른 면에 포함되지 않는 면을 **극대면(facet)** 이라 하고, 극대면이 모두 크기 $D$ 인 복합체를 **순수(pure)** 복합체라 한다. 면들 $G_1,\dots,G_k$ 의 부분집합 전체가 이루는 복합체를 $\langle G_1,\dots,G_k\rangle$ 로 쓴다.

정팔면체의 겉면은 극대면 여덟 장이 모두 크기 $3$ 이므로 $D=3$ 인 순수 복합체다. 변 $12$ 와 꼭짓점 $3$ 만 있는 복합체는 극대면의 크기가 $2$ 와 $1$ 이라 순수가 아니다.

## Shelling

순수 복합체 $\Delta$ 의 극대면 전체를 늘어놓은 순서 $F_1,\dots,F_m$ 이 다음 조건을 만족하면 이 순서를 **shelling** 이라 한다. $j\ge2$ 마다 다음 복합체가 극대면이 모두 크기 $D-1$ 인 순수 복합체다.

$$
\langle F_j\rangle\cap\langle F_1,\dots,F_{j-1}\rangle
$$

shelling 이 있는 순수 복합체를 **shellable** 복합체라 한다. 직관 절의 순서에서 $F_j$ 와 앞의 것들의 공통 부분은 모서리 하나, 모서리 둘, 모서리 셋이므로 이 순서는 shelling 이고 정팔면체의 겉면은 shellable 이다.

꼭짓점 $1,2,3,4$ 와 변 $12$, $34$ 로 된 복합체에서 두 극대면의 공통 부분은 공집합 하나로 된 복합체 $\lbrace\varnothing\rbrace$ 이고, 그 극대면의 크기 $0$ 이 $D-1=1$ 이 아니다. 순서를 바꿔도 같으므로 이 복합체는 shellable 이 아니다.

## 제한

shelling $F_1,\dots,F_m$ 에서 극대면 $F_j$ 의 **제한(restriction)** 은 다음 꼭짓점 집합이다.

$$
R(F_j)=\lbrace v\in F_j:\thinspace F_j\setminus\lbrace v\rbrace\in\langle F_1,\dots,F_{j-1}\rangle\rbrace
$$

$R(F_1)=\varnothing$ 이다. $\vert R(F_j)\vert$ 는 $F_j$ 가 앞의 것들과 공유하는 크기 $D-1$ 면의 수다. 직관 절에서 $R(\lbrace 1',2,3\rbrace)=\lbrace 1'\rbrace$, $R(\lbrace 1',2',3\rbrace)=\lbrace 1',2'\rbrace$, $R(\lbrace 1',2',3'\rbrace)=\lbrace 1',2',3'\rbrace$ 이다.

# 성질

## 면의 분할과 h 벡터

shelling $F_1,\dots,F_m$ 의 $j$ 번째 단계에서 새로 생기는 면은 $R(F_j)\subseteq G\subseteq F_j$ 인 $G$ 전체다. 그래서 $\Delta$ 의 면 전체가 구간 $\lbrack R(F_j),F_j\rbrack$ 들로 겹치지 않게 나뉘고, h 벡터는 다음 식으로 나온다[^1].

$$
h_i=\char35{}\lbrace j:\thinspace\vert R(F_j)\vert=i\rbrace
$$

증명의 요지. $F_j$ 의 부분집합 $G$ 가 앞서 있었다는 것은 $G$ 가 $F_j$ 와 앞의 것들의 공통 부분에 든다는 것이다. 공통 부분은 크기 $D-1$ 면 $F_j\setminus\lbrace v\rbrace$ 들로 생성되므로, $G$ 가 앞서 있었던 것은 어떤 $v\in R(F_j)$ 가 $G$ 에 없는 것과 동치다. 크기 $r$ 인 $R$ 에서 크기 $D$ 인 $F$ 까지의 구간이 Stanley–Reisner 환 문서의 급수에 보태는 양은 다음 식으로 나온다.

$$
\sum_{s=0}^{D-r}\binom{D-r}{s}\frac{t^{r+s}}{(1-t)^{r+s}}=\frac{t^r}{(1-t)^r}\left(1+\frac{t}{1-t}\right)^{D-r}=\frac{t^r}{(1-t)^D}
$$

이것을 $j$ 에 대해 더하면 위의 $h_i$ 식이 나온다.

그래서 shellable 복합체의 h 벡터는 음이 아니다. 변 $12$, $34$ 의 복합체는 Stanley–Reisner 환 문서에서 $h_2=-1$ 이었으므로 이 결과로도 shellable 이 아니다. 제한의 크기를 세는 수는 순서에 따라 달라 보이지만, h 벡터는 $f_i$ 로 정해지므로 shelling 을 어떻게 골라도 같다.

## 호모토피 유형과 Cohen–Macaulay 성질

$D-1$ 차원 shellable 복합체는 $D-1$ 차원 구면 $h_D$ 개의 한 점 합과 [호모토피 동치](homotopy-equivalence.md)다. $h_D$ 는 $R(F_j)=F_j$ 인 극대면, 곧 경계 전체가 앞서 더한 극대면에 든 극대면의 수다[^7].

$R(F_j)\ne F_j$ 인 단계는 공 하나를 경계의 한 조각을 따라 접합하므로 호모토피 유형을 바꾸지 않는다. $R(F_j)=F_j$ 인 단계는 공을 경계 구면 전체를 따라 접합하므로 구면 하나를 더한다. 정팔면체에서는 마지막 장만 $R(F)=F$ 이어서 $h_3=1$ 이고, 겉면은 2 차원 구면이다.

shellable 복합체는 모든 체 $k$ 위에서 [Cohen–Macaulay 복합체](cohen-macaulay-rings.md)다[^2].

증명의 요지. shellable 복합체의 면의 링크(link)도 shellable 이다. 앞의 호모토피 결과로 모든 링크의 축약 [호몰로지](homology.md)가 가장 높은 차수에만 있으므로 Stanley–Reisner 환 문서의 Reisner 판정법(Reisner's criterion)을 통과한다.

역은 성립하지 않는다. 사면체를 삼각분할한 3 차원 공은 Reisner 판정법으로 Cohen–Macaulay 이지만, Rudin 은 극대면 $41$ 개로 된 shellable 이 아닌 삼각분할을 만들었다[^3].

## Bruggesser–Mani 정리

Bruggesser 와 Mani 는 볼록 다면체의 경계 복합체가 shellable 임을 보였다. 이것을 **Bruggesser–Mani 정리(Bruggesser–Mani theorem)** 라 한다[^4].

[볼록 다면체](convex-polytopes.md) $P$ 의 내부를 지나고 극대면들의 초평면과 서로 다른 점에서 만나는 직선을 하나 잡는다. 점이 극대면 $F_1$ 위에서 출발해 직선을 따라 바깥으로 무한히 멀어진 뒤 반대편에서 돌아올 때, 그 점에서 보이는 극대면이 하나씩 늘어난다. 늘어나는 순서가 shelling 이고, 이것을 **직선 shelling(line shelling)** 이라 한다.

단체 다면체의 경계 복합체는 순수 복합체이고, 그 극대면은 [면 격자](face-lattice.md)의 꼭짓점 집합으로 적은 $(d-1)$ 차원 면이다.

## Dehn–Sommerville 관계식

단체 다면체의 직선 shelling 을 거꾸로 놓은 순서도 shelling 이고, 거꾸로 놓은 순서에서 $F$ 의 제한은 $F\setminus R(F)$ 다[^1].

거꾸로 놓은 순서는 직선을 반대 방향으로 돌 때의 직선 shelling 이다. 제한의 크기가 $i$ 에서 $D-i$ 로 바뀌므로 $h_i=h_{D-i}$ 이고, 이것이 볼록 다면체 문서의 Dehn–Sommerville 관계식(Dehn–Sommerville equations)이다. 정팔면체에서 $R$ 의 크기 $0,1,1,1,2,2,2,3$ 은 여집합의 크기 $3,2,2,2,1,1,1,0$ 으로 바뀌어 h 벡터 $(1,3,3,1)$ 이 대칭이다.

# 활용

- Euler–Poincaré 관계식. 볼록 다면체 문서의 관계식은 직선 shelling 을 따라 극대면을 하나씩 더하면서 [Euler 지표](euler-characteristic.md)가 마지막 단계에서만 바뀐다는 귀납으로 증명할 수 있다. Schläfli 의 19 세기 증명은 경계가 shellable 이라는 것을 증명 없이 썼고, Bruggesser–Mani 정리가 그 빈 단계를 채웠다[^4].
- 상계 정리(upper bound theorem). McMullen 은 직선 shelling 에서 h 벡터를 세어 꼭짓점이 $n$ 개인 다면체의 $h_i$ 가 [순환 다면체](cyclic-polytopes.md)의 것 이하임을 보였다[^5].
- Stanley–Reisner 환. shellable 복합체는 Cohen–Macaulay 이므로 Stanley–Reisner 환 문서의 Stanley 정리를 쓰면 h 벡터가 [Macaulay 정리](macaulay-theorem.md)의 조건을 만족한다.
- [Matroid](matroids.md)의 독립 복합체. 독립집합 전체가 이루는 단체 복합체는 순수이고 shellable 이다. Provan 과 Billera 는 이것을 다면체 그래프의 지름 문제에 썼다[^6].

[^1]: G. M. Ziegler, *Lectures on Polytopes*, Graduate Texts in Mathematics 152, Springer, 1995, 8 장.
[^2]: R. P. Stanley, *Combinatorics and Commutative Algebra*, 2nd ed., Progress in Mathematics 41, Birkhäuser, 1996, 3 장.
[^3]: M. E. Rudin, "An unshellable triangulation of a tetrahedron", *Bulletin of the American Mathematical Society* 64 (1958), 90–91.
[^4]: H. Bruggesser, P. Mani, "Shellable decompositions of cells and spheres", *Mathematica Scandinavica* 29 (1971), 197–205.
[^5]: P. McMullen, "The maximum numbers of faces of a convex polytope", *Mathematika* 17 (1970), 179–184.
[^6]: J. S. Provan, L. J. Billera, "Decompositions of simplicial complexes related to diameters of convex polyhedra", *Mathematics of Operations Research* 5 (1980), 576–594.
[^7]: A. Björner, "Topological methods", in *Handbook of Combinatorics*, Vol. II, Elsevier, 1995, 1819–1872.

# 연관 문서

## 선수지식

- [면 격자](face-lattice.md)
- [Stanley–Reisner 환](stanley-reisner-rings.md)

## 더 알아보기

- [꼭짓점 분해 가능성](vertex-decomposability.md)

#combinatorics #optimization #algebraic_topology #ring_theory

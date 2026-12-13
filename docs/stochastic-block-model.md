# 확률적 블록 모형

# 개요

**확률적 블록 모형(stochastic block model)** 은 정점을 몇 개의 무리로 나눈 뒤, 같은 무리의 두 정점은 높은 확률로, 다른 무리의 두 정점은 낮은 확률로 간선을 넣어 만드는 무작위 그래프다. 친구 관계 그래프만 보고 사람들이 어느 동아리에 속했는지 맞히려 할 때, 동아리 안에서는 친구가 잦고 밖에서는 드물다는 것만으로 어디까지 맞힐 수 있는지가 이런 물음이다.

모형은 무리 안과 밖의 간선 확률 두 개로 이 물음을 계산으로 바꾸고, 무리를 우연보다 잘 맞힐 수 있는 문턱과 모두 맞힐 수 있는 문턱을 두 확률의 식으로 준다.

# 직관

정점 $n$ 개를 두 무리로 반씩 나누고 정점 $v$ 의 무리를 $\sigma_v=\pm 1$ 로 적는다. 같은 무리의 쌍은 확률 $p$, 다른 무리의 쌍은 확률 $q\lt p$ 로 잇는다. 성분 $(u,v)$ 의 기댓값은 $\sigma_u\sigma_v=1$ 이면 $p$, $-1$ 이면 $q$ 이므로 $\frac{p+q}{2}+\frac{p-q}{2}\sigma_u\sigma_v$ 로 한 식에 적힌다. 그래서 인접행렬 $A$ 의 기댓값은 대각선을 빼면 다음과 같다.

$$
\mathbb E\lbrack A\rbrack=\frac{p+q}{2}\thinspace\mathbf 1\mathbf 1^{\top}+\frac{p-q}{2}\thinspace\sigma\sigma^{\top}
$$

무리가 반씩이면 $\mathbf 1$ 과 $\sigma$ 가 직교하므로, 이 행렬은 계수가 $2$ 이고 고윳값이 $n(p+q)/2$ ($\mathbf 1$ 방향)와 $n(p-q)/2$ ($\sigma$ 방향), 나머지는 $0$ 이다. 두 번째 고유벡터가 무리 표시 $\sigma$ 다. 관측한 $A$ 는 여기에 평균 $0$ 인 잡음이 더해진 것이므로, $A$ 의 두 번째 고유벡터의 부호로 무리를 가른다. 잡음 행렬의 노름이 고윳값의 간격 $n(p-q)/2$ 보다 작으면 [Davis–Kahan sin θ 정리](davis-kahan-theorem.md)로 두 고유벡터의 각이 작고, 잘못 갈린 정점이 적다.

$p=a/n$, $q=b/n$ 처럼 평균 차수가 상수이면 이 방법이 막힌다. 예를 들어 $a=5$, $b=1$ 이면 한 정점의 이웃은 평균 $3$ 명이다. 차수가 $\log n/\log\log n$ 규모인 정점이 생기고, 그런 정점 하나가 $A$ 에 $\sqrt{\log n/\log\log n}$ 규모의 고윳값을 만든다. 무리 신호의 고윳값 $(a-b)/2$ 는 상수이므로 큰 차수 정점이 만든 고유벡터에 묻힌다.

# 정의

## 확률적 블록 모형

정점 집합 $\lbrace 1,\dots,n\rbrace$ 의 각 정점에 무리 $\sigma_v\in\lbrace 1,\dots,k\rbrace$ 를 서로 독립으로 고르게 준다. $k\times k$ 대칭 행렬 $W$ 로 두 정점 $u\ne v$ 를 확률 $W_{\sigma_u\sigma_v}$ 로 서로 독립으로 잇는다. 이 무작위 그래프를 **확률적 블록 모형** 이라 한다.

$k=2$ 이고 $W$ 의 대각 성분이 $a/n$, 비대각 성분이 $b/n$ 이면 대칭 두 무리 모형이라 한다. $a=b$ 이면 [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md)다.

## 검출과 복원

그래프만 보고 만든 추정 $\hat\sigma$ 가 무리 번호를 바꾸는 것까지 허용해 $\sigma$ 와 일치하는 정점의 비율을 겹침이라 한다. 어떤 $\varepsilon\gt 0$ 에 대해 겹침이 $\frac1k+\varepsilon$ 이상일 확률이 $1$ 로 가면 **검출(detection)** 이 가능하다고 한다. 확률 $1-o(1)$ 로 모든 정점을 맞히면 **완전 복원(exact recovery)** 이 가능하다고 한다.

# 성질

## 검출 문턱

정리(Mossel–Neeman–Sly, Massoulié)[^1][^2][^3]. 대칭 두 무리 모형에서 검출은 다음이 성립할 때만 가능하다.

$$
(a-b)^2\gt 2(a+b)
$$

$a=5$, $b=1$ 이면 $16\gt12$ 로 검출이 되고, $a=4$, $b=1$ 이면 $9\lt10$ 으로 되지 않는다. 이 문턱은 Decelle–Krzakala–Moore–Zdeborová 가 통계물리의 계산으로 추측했다[^4].

정점 하나에서 같은 무리 $n/2$ 명과 각각 확률 $a/n$ 으로, 다른 무리 $n/2$ 명과 확률 $b/n$ 으로 이어지므로 이웃 수는 평균 $a/2$ 와 $b/2$ 인 Poisson 두 개의 합이다. 그래서 반지름 $o(\log n)$ 까지의 근방은 평균 자녀 수 $d=(a+b)/2$ 인 Poisson 분지 나무와 비슷하다. 간선을 따라 무리가 같을 확률은 $a/(a+b)$, 다를 확률은 $b/(a+b)$ 다. 무리 표시는 이 나무 위의 이진 대칭 채널 전파이고, 고윳값은 두 확률의 차 $\lambda=(a-b)/(a+b)$ 다. 위 문턱은 [나무 위의 재구성 문제](tree-reconstruction.md)의 Kesten–Stigum 경계 $d\lambda^2\gt 1$ 이다. 두 값을 넣으면 다음과 같다.

$$
\begin{aligned}
d\lambda^2&=\frac{a+b}{2}\cdot\frac{(a-b)^2}{(a+b)^2}\cr
&=\frac{(a-b)^2}{2(a+b)}
\end{aligned}
$$

문턱 아래에서는 나무 위의 재구성이 불가능하다는 것으로 검출이 불가능함을 보인다.

## 비역행 행렬

정리(Bordenave–Lelarge–Massoulié)[^5]. 방향 간선 $u\to v$ 를 행과 열로 하고, $v=x$ 이며 $y\ne u$ 일 때 $(u\to v,x\to y)$ 성분이 $1$ 인 비역행 행렬(non-backtracking matrix) $B$ 를 둔다. 문턱 위에서 $B$ 의 첫 고윳값은 $d=(a+b)/2$, 두 번째 고윳값은 $(a-b)/2$ 에 가깝고, 나머지 고윳값은 반지름 $\sqrt{(a+b)/2}$ 의 원판 안에 든다. 두 번째 고윳값이 원판 밖에 있다는 조건은 $(a-b)/2\gt\sqrt{(a+b)/2}$ 이고, 양변을 제곱하면 검출 문턱 $(a-b)^2\gt2(a+b)$ 와 같다.

$B$ 는 간선을 따라 걷되 바로 되돌아가지 않는 걸음을 센다. 인접행렬의 거듭제곱은 차수 $D$ 인 정점에서 갔다 왔다를 되풀이하는 걸음을 많이 세어 $\sqrt D$ 규모의 고윳값을 만들지만, $B$ 는 그런 걸음을 세지 않으므로 큰 차수 정점이 큰 고윳값을 만들지 못한다. 두 번째 고유벡터로 무리를 가르면 문턱 위에서 검출이 된다. 이 방법은 Krzakala 외가 제안했다[^6].

## 완전 복원 문턱

정리(Abbe–Bandeira–Hall, Mossel–Neeman–Sly)[^7][^8]. $p=a\log n/n$, $q=b\log n/n$ 인 대칭 두 무리 모형에서 완전 복원은 다음이 성립할 때만 가능하다.

$$
(\sqrt a-\sqrt b)^2\gt 2
$$

완전 복원이 실패하는 것은 자기 무리보다 다른 무리에 이웃이 더 많은 정점이 생길 때다. 한 정점이 그렇게 될 확률은 대략 $n^{-(\sqrt a-\sqrt b)^2/2}$ 이다. 정점이 $n$ 개이므로 그런 정점 수의 기댓값은 이것에 $n$ 을 곱한 $n^{1-(\sqrt a-\sqrt b)^2/2}$ 이고, 지수가 음수여야 $0$ 으로 간다. 지수가 음수라는 조건이 위 문턱이다. 예를 들어 $a=9$, $b=1$ 이면 $(3-1)^2=4\gt2$ 로 복원이 되고, $a=4$, $b=1$ 이면 $1\lt2$ 로 되지 않는다.

# 활용

- 망의 군집 찾기. 사회망, 인용망, 단백질 상호작용망에서 정점의 무리를 찾는 방법의 성능을 이 모형 위에서 잰다. 스펙트럼 군집, 반정부호 계획, 신념 전파가 어느 문턱까지 통하는지가 비교의 기준이다.
- 계산과 정보의 간격. 무리가 $k\ge 5$ 개이면 정보로는 검출이 가능하지만 알려진 다항 시간 방법이 통하지 않는 범위가 있다는 추측이 있고, [숨긴 클릭 문제](planted-clique.md)와 같은 계산 어려움의 예로 쓰인다[^4].
- 그래프 극한. 무리 수를 늘리면 확률적 블록 모형은 $\lbrack 0,1\rbrack^2$ 위의 대칭 함수로 그래프를 만드는 모형의 계단 함수 근사이고, 이 함수를 그래프에서 추정하는 통계 문제의 기본 모형이다.

[^1]: E. Mossel, J. Neeman, A. Sly, *Reconstruction and estimation in the planted partition model*, Probab. Theory Related Fields **162** (2015), 431–461.

[^2]: E. Mossel, J. Neeman, A. Sly, *A proof of the block model threshold conjecture*, Combinatorica **38** (2018), 665–708.

[^3]: L. Massoulié, *Community detection thresholds and the weak Ramanujan property*, Proc. 46th ACM STOC (2014), 694–703.

[^4]: A. Decelle, F. Krzakala, C. Moore, L. Zdeborová, *Asymptotic analysis of the stochastic block model for modular networks and its algorithmic applications*, Phys. Rev. E **84** (2011), 066106.

[^5]: C. Bordenave, M. Lelarge, L. Massoulié, *Non-backtracking spectrum of random graphs: community detection and non-regular Ramanujan graphs*, Ann. Probab. **46** (2018), 1–71.

[^6]: F. Krzakala, C. Moore, E. Mossel, J. Neeman, A. Sly, L. Zdeborová, P. Zhang, *Spectral redemption in clustering sparse networks*, Proc. Natl. Acad. Sci. USA **110** (2013), 20935–20940.

[^7]: E. Abbe, A. S. Bandeira, G. Hall, *Exact recovery in the stochastic block model*, IEEE Trans. Inform. Theory **62** (2016), 471–487.

[^8]: E. Mossel, J. Neeman, A. Sly, *Consistency thresholds for the planted bisection model*, Electron. J. Probab. **21** (2016), no. 21.

# 연관 문서

## 선수지식

- [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md)
- [나무 위의 재구성 문제](tree-reconstruction.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #graph_theory #statistics

# 고차원 Expander

# 개요

**고차원 Expander(high-dimensional expander)** 는 꼭짓점과 간선 위에 삼각형 같은 더 높은 차원의 면을 붙인 도형으로, 꼭짓점마다 그 주변을 이루는 작은 그래프가 모두 잘 연결된 것이다. 원형 그래프는 정점 수가 얼마든 각 정점의 주변이 같은 모양이어서, 정점 주변만 보아서는 그 위의 무작위 걷기가 빨리 섞이는지 알 수 없다. 삼각형을 붙이면 꼭짓점마다 그 꼭짓점을 포함하는 삼각형들로 만든 작은 그래프가 생기고, 이 작은 그래프들의 고윳값만으로 전체 그래프와 면 위의 걷기가 얼마나 빨리 섞이는지 정해진다.

# 직관

꼭짓점 $1,2,3,4$ 의 사면체 겉면을 본다. 겉면은 다음 삼각형 면 넷과 그 변, 꼭짓점으로 이루어진다.

$$
\lbrace 1,2,3\rbrace,\quad\lbrace 1,2,4\rbrace,\quad\lbrace 1,3,4\rbrace,\quad\lbrace 2,3,4\rbrace
$$

간선만 보면 완전그래프 $K_4$ 이고, 이웃을 고르게 골라 걷는 [무작위 걷기](random-walks.md)의 전이행렬의 고윳값은 $1,-\frac13,-\frac13,-\frac13$ 이다.

꼭짓점 $1$ 의 주변을 본다. $1$ 을 포함하는 삼각형 셋에서 $1$ 을 빼면 변 $\lbrace 2,3\rbrace,\lbrace 2,4\rbrace,\lbrace 3,4\rbrace$ 가 남고, 이 변들은 삼각형 그래프 $K_3$ 를 이룬다. $K_3$ 위 걷기의 고윳값은 $1,-\frac12,-\frac12$ 이다. 다른 꼭짓점의 주변도 같은 $K_3$ 다.

주변 그래프의 두 번째 고윳값 $\lambda=-\frac12$ 를 $\lambda/(1-\lambda)$ 에 넣으면 $-\frac13$ 이 나오고, 이것이 $K_4$ 의 두 번째 고윳값이다. 성질 절의 내림 정리가 이 관계를 모든 도형에서 부등식으로 준다. 주변의 작은 그래프만 계산해서 전체 그래프의 고윳값을 위에서 누른다.

# 정의

## 단체 복합체와 연결 고리

**단체 복합체(simplicial complex)** $X$ 는 꼭짓점 집합 $V$ 의 유한 부분집합들의 모임으로, $\sigma\in X$ 이고 $\tau\subseteq\sigma$ 이면 $\tau\in X$ 인 것이다. 원소 $\sigma$ 를 면(face)이라 하고, $|\sigma|=k+1$ 이면 $k$ 차원 면이라 한다. 공집합은 $-1$ 차원 면이다.

가장 큰 면이 모두 $d$ 차원이면 $X$ 를 $d$ 차원 순수(pure) 복합체라 한다. 직관 절의 사면체 겉면은 $2$ 차원 순수 복합체다.

면 $\sigma$ 의 **연결 고리(link)** 는 다음 복합체다.

$$
X_\sigma=\lbrace\tau\in X:\tau\cap\sigma=\varnothing,\quad\tau\cup\sigma\in X\rbrace
$$

공집합의 연결 고리는 $X$ 자신이다. 직관 절에서 $X\_{\lbrace 1\rbrace}$ 은 꼭짓점 $2,3,4$ 와 변 셋으로 된 $K_3$ 다.

## 가중치와 연결 고리의 걷기

$d$ 차원 순수 복합체의 $d$ 차원 면 $F$ 마다 양수 가중치 $w(F)$ 를 주고, 낮은 차원 면의 가중치는 $w(\sigma)=\sum\_{F\supseteq\sigma}w(F)$ 로 정한다. 따로 정하지 않으면 $w(F)=1$ 이다.

$\dim\sigma\le d-2$ 이면 $X_\sigma$ 에는 간선이 있다. $X_\sigma$ 의 꼭짓점 $a$ 에서 이웃 $b$ 로 $w(\sigma\cup\lbrace a,b\rbrace)$ 에 비례하는 확률로 옮기는 걷기를 $X_\sigma$ 의 걷기라 하고, 그 전이행렬의 두 번째로 큰 고윳값을 $\lambda_2(X_\sigma)$ 라 한다. 사면체 겉면에서는 모든 변이 삼각형 둘에 들어 있으므로 가중치가 고르고, 직관 절의 고윳값이 그대로 나온다.

## 국소 스펙트럼 Expander

$\dim\sigma\le d-2$ 인 모든 면 $\sigma$ 에서 $X_\sigma$ 의 간선 그래프가 연결되어 있고 $\lambda_2(X_\sigma)\le\lambda$ 이면 $X$ 를 **국소 $\lambda$ 스펙트럼 expander(local spectral expander)** 라 한다[^1]. 공집합도 이 조건에 들어가므로 $X$ 의 간선 그래프 자체도 $\lambda$ 이하의 두 번째 고윳값을 가져야 한다. 사면체 겉면은 국소 $(-\frac13)$ 스펙트럼 expander 다.

## 내림-올림 걷기

$d$ 차원 면 위의 **내림-올림 걷기(down-up walk)** 는 지금의 면 $F$ 에서 꼭짓점 하나를 고르게 골라 빼고, 남은 $(d-1)$ 차원 면 $\sigma$ 를 포함하는 $d$ 차원 면 $F'$ 을 $w(F')$ 에 비례하는 확률로 골라 옮기는 걷기다. $F'=F$ 일 수도 있다.

사면체 겉면에서는 삼각형의 꼭짓점 하나를 빼면 변이 남고, 그 변을 포함하는 삼각형은 지금의 삼각형과 다른 하나다. 그래서 제자리에 머물 확률이 $\frac12$ 이고 다른 세 삼각형으로 각각 $\frac16$ 의 확률로 옮긴다.

# 성질

## 내림 정리

**내림 정리(trickle-down theorem)**. $X$ 가 $2$ 차원 이상의 순수 복합체이고 간선 그래프가 연결되어 있으며, 모든 꼭짓점 $v$ 에서 $X_v$ 의 간선 그래프가 연결되어 있고 $\lambda_2(X_v)\le\lambda\lt\frac12$ 이면 다음이 성립한다[^2].

$$
\lambda_2(X)\le\frac{\lambda}{1-\lambda}
$$

증명의 요지. $X$ 의 걷기의 고유벡터 $f$ 를 꼭짓점 $v$ 의 이웃으로 제한하면 $X_v$ 위의 함수가 된다. $f$ 의 [Rayleigh 몫](rayleigh-quotient.md)을 모든 $v$ 의 연결 고리에서의 몫의 평균으로 쓰고, 각 연결 고리에서 상수 성분과 나머지로 나누면 나머지 성분이 $\lambda$ 배 이하로 줄어든다. 이 부등식을 정리하면 $\lambda_2(X)$ 가 $\lambda/(1-\lambda)$ 이하다.

정리를 차원마다 되풀이하면, $(d-2)$ 차원 면의 연결 고리만 $\lambda_2\le\lambda$ 를 만족하고 모든 연결 고리가 연결되어 있고 $\lambda\lt 1/d$ 일 때 $X$ 자신의 두 번째 고윳값이 $\lambda/(1-(d-1)\lambda)$ 이하다. 가장 큰 차원 바로 아래의 연결 고리는 간선 그래프 하나씩이므로, 크기가 작은 그래프들만 계산해서 전체를 판정한다.

## 국소에서 전역으로

$i$ 차원 면들의 연결 고리의 $\lambda_2$ 최댓값을 $\gamma_i$ 라 한다($i=-1,0,\dots,d-2$). 모든 $\gamma_i\lt 1$ 이면 $d$ 차원 면 위의 내림-올림 걷기의 스펙트럼 간격(spectral gap) $\gamma$ 가 다음을 만족한다[^3].

$$
\gamma\ge\frac{1}{d+1}\prod\_{i=-1}^{d-2}(1-\gamma_i)
$$

사면체 겉면에서는 $d=2$, $\gamma\_{-1}=-\frac13$, $\gamma_0=-\frac12$ 이므로 하한이 $\frac13\cdot\frac43\cdot\frac32=\frac23$ 이다. 정의 절의 내림-올림 걷기의 전이행렬은 $\frac12 I+\frac16(J-I)$ 이고($J$ 는 성분이 모두 $1$ 인 행렬) 고윳값이 $1,\frac13,\frac13,\frac13$ 이므로 실제 간격도 $\frac23$ 이다.

## 스핀계의 복합체

정점 $n$ 개에 $0$ 이나 $1$ 을 주는 분포 $\mu$ 에서 꼭짓점을 정점과 값의 쌍 $(u,s)$ 로 두고, 배치 $\sigma$ 하나마다 $\lbrace(u,\sigma_u):u\in V\rbrace$ 를 $(n-1)$ 차원 면으로 두어 가중치 $\mu(\sigma)$ 를 준다. 이 복합체의 내림-올림 걷기는 정점 하나를 고르게 골라 그 값을 조건부 분포로 다시 뽑는 [Glauber 동역학](glauber-dynamics.md)이다.

정점 $k$ 개의 값을 정한 면 $\tau$ 의 연결 고리는 고정한 조건부 분포 $\mu^\tau$ 의 복합체이고, 그 걷기의 두 번째 고윳값은 영향 행렬 $\Psi\_{\mu^\tau}$ 의 가장 큰 고윳값을 $n-k-1$ 로 나눈 값이다[^4]. 그래서 [스펙트럼 독립성](spectral-independence.md)은 이 복합체가 국소 스펙트럼 expander 라는 조건이고, 위 곱 공식이 Glauber 동역학의 스펙트럼 간격 하한이 된다.

# 활용

- 유계 차수의 고차원 Expander 의 존재. 국소체 위 $\mathrm{PGL}\_{d+1}$ 의 [Bruhat–Tits 건물](bruhat-tits-buildings.md)의 몫으로 만든 Ramanujan 복합체(Ramanujan complex)는 꼭짓점의 차수가 유계이고 모든 연결 고리의 고윳값이 작다[^5]. [Ramanujan 그래프의 명시적 구성](ramanujan-graphs.md)을 고차원으로 넓힌 것이다.
- Glauber 동역학의 혼합. [단단한 알갱이 모형](hard-core-model.md)을 유일성 문턱 아래 전체에서 다항식 시간에 표본추출하는 결과가 스핀계의 복합체에 국소에서 전역으로 가는 정리를 적용해 증명된다[^4].
- 매트로이드 기저의 표본추출. [매트로이드](matroids.md)의 독립집합 복합체는 모든 연결 고리의 $\lambda_2$ 가 $0$ 이하이고, 그래서 기저 위의 기저 교환 걷기의 스펙트럼 간격이 $1/r$ 이상이다($r$ 은 계수). 기저의 수를 근사적으로 세는 다항식 시간 알고리즘이 여기서 나온다[^6].

[^1]: I. Dinur, T. Kaufman, High dimensional expanders imply agreement expanders, *Proceedings of FOCS 2017* (2017).
[^2]: I. Oppenheim, Local spectral expansion approach to high dimensional expanders part I: descent of spectral gaps, *Discrete & Computational Geometry* 59 (2018).
[^3]: V. L. Alev, L. C. Lau, Improved analysis of higher order random walks and applications, *Proceedings of STOC 2020* (2020).
[^4]: N. Anari, K. Liu, S. Oveis Gharan, Spectral independence in high-dimensional expanders and applications to the hardcore model, *Proceedings of FOCS 2020* (2020).
[^5]: A. Lubotzky, B. Samuels, U. Vishne, Ramanujan complexes of type Ãd, *Israel Journal of Mathematics* 149 (2005).
[^6]: N. Anari, K. Liu, S. Oveis Gharan, C. Vinzant, Log-concave polynomials II: high-dimensional walks and an FPRAS for counting bases of a matroid, *Proceedings of STOC 2019* (2019).

# 연관 문서

## 선수지식

- [Expander 그래프](expander-graphs.md)

## 더 알아보기

- [스펙트럼 독립성](spectral-independence.md)

#combinatorics #graph_theory #probability #algorithms

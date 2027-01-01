# RANSAC

# 개요

**RANSAC(random sample consensus)** 은 자료에 크게 틀린 점이 섞여 있을 때, 모형을 정하는 데 필요한 최소 개수의 점을 무작위로 골라 모형을 세우고 그 모형에 맞는 점이 충분히 많은지 확인하기를 되풀이하는 모형 맞춤 방법이다[^1]. Fischler 와 Bolles 는 점 일곱 개 가운데 하나가 크게 틀린 직선 맞춤 예를 들었다. [선형회귀](linear-regression.md)의 최소제곱법은 그 한 점에 끌려 직선이 어긋나고, 잔차가 가장 큰 점을 버리는 보정을 더해도 맞는 직선을 찾지 못한다[^1]. RANSAC 은 점 전체를 평균하지 않고 작은 표본에서 시작해, 그 표본이 세운 모형에 동의하는 점을 세어 모형을 고른다.

# 직관

평면의 점들에 직선을 맞춘다. 직선은 점 두 개로 정해지므로 점 둘을 무작위로 골라 직선을 긋는다[^2]. 나머지 점마다 직선까지의 거리를 재어, 정한 허용 오차 안에 드는 점의 수를 센다. 두 점이 모두 맞는 점이었다면 직선이 맞는 점들 근처를 지나 많은 점이 허용 오차 안에 든다. 둘 가운데 하나라도 틀린 점이었다면 직선이 엉뚱한 곳을 지나 허용 오차 안의 점이 적다.

이 시도를 여러 번 하고 허용 오차 안의 점이 가장 많은 직선을 고른다[^3]. 틀린 점이 아무리 멀리 있어도 그 점은 표본에 뽑히지 않은 시도에서는 직선에 영향을 주지 못한다. 맞는 점만 뽑힌 시도가 한 번이라도 있으면 된다.

# 정의

## 알고리즘

모형의 자유 모수를 정하는 데 점이 최소 $n$ 개 필요하다고 하자. 자료점 집합 $P$ 에 대해 다음을 한다[^1].

1. $P$ 에서 점 $n$ 개로 된 부분집합 $S\_1$ 을 무작위로 고르고, $S\_1$ 으로 모형을 정한다.
2. 그 모형에서 정한 허용 오차 안에 드는 $P$ 의 점 전체 $S\_1^\ast$ 를 구한다. $S\_1^\ast$ 를 $S\_1$ 의 **합의 집합(consensus set)** 이라 한다.
3. $S\_1^\ast$ 의 크기가 문턱 $t$ 보다 크면 $S\_1^\ast$ 전체로 모형을 다시 맞춘다. $t$ 는 $P$ 에 섞인 크게 틀린 점의 수를 어림해 정한다.
4. 그렇지 않으면 새 부분집합으로 1 단계부터 되풀이한다. 정한 횟수 안에 문턱을 넘지 못하면 가장 큰 합의 집합으로 맞추거나 실패로 끝낸다.

직관 절의 직선 맞춤은 $n=2$ 이고, 합의 집합은 직선까지의 거리가 허용 오차 안인 점들이다.

## 맞는 점과 틀린 점

모형을 정할 때 허용 오차 안에 드는 점을 맞는 점(inlier), 크게 틀린 점을 이상치(outlier)라 한다. 점 하나를 무작위로 골랐을 때 맞는 점일 확률을 $w$ 라 한다. 점 일곱 개 가운데 하나가 틀린 Fischler–Bolles 의 예에서 $w=6/7$ 이다.

# 성질

## 필요한 시도 횟수

표본의 점 $n$ 개가 모두 맞는 점일 확률은, 점을 독립으로 고른다고 어림하면 $b=w^n$ 이다. 처음으로 맞는 점만 뽑힐 때까지의 시도 횟수 $k$ 는 기하분포를 따르므로 기댓값과 표준편차가 다음과 같다[^1].

$$
E(k)=w^{-n},\qquad \mathrm{SD}(k)=\frac{\sqrt{1-w^n}}{w^n}
$$

표준편차가 기댓값과 비슷해서[^1], 기댓값만큼만 시도하면 맞는 표본을 놓치는 일이 잦다. 맞는 표본이 한 번 이상 나올 확률을 $z$ 이상으로 하려면 $1-(1-b)^k\ge z$ 여야 하므로 다음 횟수가 필요하다[^1].

$$
k=\frac{\log(1-z)}{\log(1-b)}
$$

$w=0.5$, $n=4$ 이면 $b=1/16$ 이고 $E(k)=16$ 이다. $z=0.9$ 로 두면 $k=\log 0.1/\log(15/16)\approx 35.7$ 이다[^1]. $z=0.99$ 로 올리면 $k\approx 71.4$ 라 시도 $72$ 번이 필요하다[^3]. 점 $7$ 개로 정하는 모형에서 이상치가 절반이고 $z=0.95$ 이면 $1-b=127/128$ 이라 $382$ 번이 필요하다[^4]. 필요한 횟수는 $n$ 에 따라 지수적으로 늘어나므로, 모형을 정하는 점의 수가 적을수록 유리하다.

## 붕괴점과의 관계

[붕괴점](breakdown-point.md) 문서의 최소 중앙값 제곱(least median of squares, LMS) 회귀는 잔차 제곱의 합을 중앙값으로 바꾼 것이고, 자료의 절반 가까이가 오염되어도 견딘다[^5]. 최소제곱 추정량의 붕괴점은 $0$ 이다[^5]. 붕괴점 문서가 적듯 LMS 도 실무에서는 무작위 부분집합에서 출발해 계산하고, Pollefeys 는 위의 시도 횟수 공식의 출처로 Rousseeuw 를 든다[^4].

## 변형

- MLESAC. 표본을 뽑는 방법은 RANSAC 과 같고, 맞는 점의 수 대신 가능도가 가장 큰 해를 고른다[^6].
- PROSAC. 대응점에 점수를 매기고, 점수가 높은 점들의 집합을 점점 키우며 표본을 뽑는다. RANSAC 보다 백 배 넘게 빠를 때가 있고, 최악의 경우에는 RANSAC 과 같아진다[^7].
- LO-RANSAC. 맞는 점만으로 뽑은 표본이 맞는 점 전체와 맞으리라는 가정이 틀려 시도 횟수가 이론보다 많아진다고 보고, 지금까지 가장 좋은 해에 국소 최적화를 더한다. 2~3 배 빨라지고 맞는 점의 수가 10~20% 늘어난다[^8].

# 활용

- 카메라 위치 결정. Fischler 와 Bolles 는 위치를 아는 표지가 찍힌 영상에서 촬영 지점을 구하는 위치 결정 문제(location determination problem)에 RANSAC 을 적용했다[^1].
- 두 영상의 기하. 두 영상 사이의 대응점에서 [기본 행렬](fundamental-matrix.md)(fundamental matrix)을 구할 때 점 $7$ 개로 된 표본으로 7점 알고리즘을 돌리고 Sampson 오차로 합의 집합을 센다[^2]. 같은 틀로 호모그래피(homography)도 추정한다[^6].
- 파노라마 영상 합성. 특징점을 찾아 짝짓고, RANSAC 으로 두 영상 사이의 호모그래피와 맞는 짝들을 고른 뒤 영상을 이어 붙인다[^3][^9].

[^1]: M. A. Fischler, R. C. Bolles, "Random sample consensus: a paradigm for model fitting with applications to image analysis and automated cartography", *Communications of the ACM* 24 (1981), no. 6, 381–395, https://www.sri.com/wp-content/uploads/2021/12/ransac-publication.pdf
[^2]: T. Svoboda, RANSAC 강의 슬라이드, 체코 공과대학(2009), https://cw.fel.cvut.cz/wiki/_media/courses/bxaro/2009svobodaransac.pdf
[^3]: N. Snavely, CS5670 Lecture 9: RANSAC, Cornell 대학 강의 자료, https://cs.cornell.edu/courses/cs5670/2018sp/lectures/lec09_ransac.pdf
[^4]: M. Pollefeys, "Robust algorithm", ECCV 2000 튜토리얼, https://cmp.felk.cvut.cz/cmp/courses/dzo/resources/tutorial-pollefeys-eccv/node59.html
[^5]: P. J. Rousseeuw, "Least median of squares regression", *Journal of the American Statistical Association* 79 (1984), no. 388, 871–880, https://www.eecs.yorku.ca/course_archive/2010-11/W/6338/lectures/LeastMedianOfSquares.pdf
[^6]: P. H. S. Torr, A. Zisserman, "MLESAC: a new robust estimator with application to estimating image geometry", *Computer Vision and Image Understanding* 78 (2000), no. 1, 138–156, DOI 10.1006/cviu.1999.0832.
[^7]: O. Chum, J. Matas, "Matching with PROSAC – progressive sample consensus", CVPR 2005, https://dspace.cvut.cz/bitstream/10467/9496/1/2005-Matching-with-PROSAC-progressive-sample-consensus.pdf
[^8]: O. Chum, J. Matas, J. Kittler, "Locally optimized RANSAC", *Pattern Recognition (DAGM 2003)*, Lecture Notes in Computer Science 2781, Springer (2003), DOI 10.1007/978-3-540-45243-0_31.
[^9]: M. Brown, D. G. Lowe, "Recognising panoramas", https://pages.cs.wisc.edu/~lizhang/courses/cs766-2012f/syllabus/10-02-feature/brown_lowe_iccv2003.pdf

# 연관 문서

## 선수지식

- [붕괴점](breakdown-point.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #algorithms #optimization
